import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Loader2 } from "lucide-react";

function RolesTab() {
  const [roles, setRoles] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [rolActual, setRolActual] = useState({
    idRol: null,
    nombre: "",
  });

  useEffect(() => {
    obtenerRoles();
  }, []);

  const obtenerRoles = async () => {
    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/api/roles/ver", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Error al obtener roles");
      }

      const data = await response.json();
      setRoles(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const abrirModalCrear = () => {
    setModoEdicion(false);
    setRolActual({ idRol: null, nombre: "" });
    setModalAbierto(true);
  };

  const abrirModalEditar = (rol) => {
    setModoEdicion(true);
    setRolActual(rol);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setRolActual({ idRol: null, nombre: "" });
    setError("");
  };

  const guardarRol = async (e) => {
    e.preventDefault();

    if (!rolActual.nombre.trim()) {
      setError("El nombre del rol es obligatorio");
      return;
    }

    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const url = modoEdicion
        ? `http://localhost:3000/api/roles/actualizar/${rolActual.idRol}`
        : "http://localhost:3000/api/roles/crear";

      const method = modoEdicion ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nombre: rolActual.nombre }),
      });

      if (!response.ok) {
        throw new Error(
          modoEdicion ? "Error al actualizar rol" : "Error al crear rol",
        );
      }

      await obtenerRoles();
      cerrarModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const eliminarRol = async (idRol) => {
    if (!window.confirm("¿Está seguro de eliminar este rol?")) {
      return;
    }

    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:3000/api/roles/eliminar/${idRol}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Error al eliminar rol");
      }

      await obtenerRoles();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="tab-container">
      <div className="acciones-bar">
        <button onClick={abrirModalCrear} className="btn-primary">
          <Plus size={18} />
          Crear Rol
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <p>{error}</p>
        </div>
      )}

      {cargando && !modalAbierto ? (
        <div className="loader-container">
          <Loader2 className="spinner" size={40} />
          <p>Cargando roles...</p>
        </div>
      ) : (
        <div className="tabla-wrapper">
          <table className="tabla-datos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre del Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {roles.length === 0 ? (
                <tr>
                  <td colSpan="3" className="no-datos">
                    No hay roles registrados
                  </td>
                </tr>
              ) : (
                roles.map((rol) => (
                  <tr key={rol.idRol}>
                    <td>{rol.idRol}</td>
                    <td>{rol.nombre}</td>
                    <td className="acciones-cell">
                      <button
                        onClick={() => abrirModalEditar(rol)}
                        className="btn-icon btn-editar"
                        title="Editar"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => eliminarRol(rol.idRol)}
                        className="btn-icon btn-eliminar"
                        title="Eliminar"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {modalAbierto && (
        <div className="modal-overlay" onClick={cerrarModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>{modoEdicion ? "Editar Rol" : "Crear Rol"}</h3>

            <form onSubmit={guardarRol}>
              <div className="form-field">
                <label>Nombre del Rol</label>
                <input
                  type="text"
                  value={rolActual.nombre}
                  onChange={(e) =>
                    setRolActual({ ...rolActual, nombre: e.target.value })
                  }
                  placeholder="Ingrese el nombre del rol"
                  required
                />
              </div>

              {error && (
                <div className="alert alert-error">
                  <p>{error}</p>
                </div>
              )}

              <div className="modal-botones">
                <button
                  type="button"
                  onClick={cerrarModal}
                  className="btn-cancelar"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={cargando}
                  className="btn-guardar"
                >
                  {cargando ? (
                    <>
                      <Loader2 className="spinner" size={18} />
                      Guardando...
                    </>
                  ) : (
                    "Guardar"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default RolesTab;
