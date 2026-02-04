import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Loader2 } from "lucide-react";

function PermisosTab() {
  const [permisos, setPermisos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoEdicion, setModoEdicion] = useState(false);
  const [permisoActual, setPermisoActual] = useState({
    idPermiso: null,
    nombre: "",
  });

  useEffect(() => {
    obtenerPermisos();
  }, []);

  const obtenerPermisos = async () => {
    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/api/permisos/ver", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Error al obtener permisos");
      }

      const data = await response.json();
      setPermisos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const abrirModalCrear = () => {
    setModoEdicion(false);
    setPermisoActual({ idPermiso: null, nombre: "" });
    setModalAbierto(true);
  };

  const abrirModalEditar = (permiso) => {
    setModoEdicion(true);
    setPermisoActual(permiso);
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setPermisoActual({ idPermiso: null, nombre: "" });
    setError("");
  };

  const guardarPermiso = async (e) => {
    e.preventDefault();

    if (!permisoActual.nombre.trim()) {
      setError("El nombre del permiso es obligatorio");
      return;
    }

    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const url = modoEdicion
        ? `http://localhost:3000/api/permisos/actualizar/${permisoActual.idPermiso}`
        : "http://localhost:3000/api/permisos/crear";

      const method = modoEdicion ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ nombre: permisoActual.nombre }),
      });

      if (!response.ok) {
        throw new Error(
          modoEdicion
            ? "Error al actualizar permiso"
            : "Error al crear permiso",
        );
      }

      await obtenerPermisos();
      cerrarModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const eliminarPermiso = async (idPermiso) => {
    if (!window.confirm("¿Está seguro de eliminar este permiso?")) {
      return;
    }

    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:3000/api/permisos/eliminar/${idPermiso}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Error al eliminar permiso");
      }

      await obtenerPermisos();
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
          Crear Permiso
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
          <p>Cargando permisos...</p>
        </div>
      ) : (
        <div className="tabla-wrapper">
          <table className="tabla-datos">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre del Permiso</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {permisos.length === 0 ? (
                <tr>
                  <td colSpan="3" className="no-datos">
                    No hay permisos registrados
                  </td>
                </tr>
              ) : (
                permisos.map((permiso) => (
                  <tr key={permiso.idPermiso}>
                    <td>{permiso.idPermiso}</td>
                    <td>{permiso.nombre}</td>
                    <td className="acciones-cell">
                      <button
                        onClick={() => abrirModalEditar(permiso)}
                        className="btn-icon btn-editar"
                        title="Editar"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => eliminarPermiso(permiso.idPermiso)}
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
            <h3>{modoEdicion ? "Editar Permiso" : "Crear Permiso"}</h3>

            <form onSubmit={guardarPermiso}>
              <div className="form-field">
                <label>Nombre del Permiso</label>
                <input
                  type="text"
                  value={permisoActual.nombre}
                  onChange={(e) =>
                    setPermisoActual({
                      ...permisoActual,
                      nombre: e.target.value,
                    })
                  }
                  placeholder="Ingrese el nombre del permiso"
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

export default PermisosTab;
