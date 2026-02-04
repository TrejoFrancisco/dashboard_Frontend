import { useState, useEffect } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";

function RolPermisoTab() {
  const [rolPermisos, setRolPermisos] = useState([]);
  const [roles, setRoles] = useState([]);
  const [permisos, setPermisos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [nuevaRelacion, setNuevaRelacion] = useState({
    idRol: "",
    idPermiso: "",
  });

  useEffect(() => {
    obtenerDatos();
  }, []);

  const obtenerDatos = async () => {
    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");

      const responseRP = await fetch(
        "http://localhost:3000/api/rol-permiso/ver",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const responseRoles = await fetch("http://localhost:3000/api/roles/ver", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const responsePermisos = await fetch(
        "http://localhost:3000/api/permisos/ver",
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (!responseRP.ok || !responseRoles.ok || !responsePermisos.ok) {
        throw new Error("Error al obtener datos");
      }

      const dataRP = await responseRP.json();
      const dataRoles = await responseRoles.json();
      const dataPermisos = await responsePermisos.json();

      setRolPermisos(dataRP);
      setRoles(dataRoles);
      setPermisos(dataPermisos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const abrirModalCrear = () => {
    setNuevaRelacion({ idRol: "", idPermiso: "" });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setNuevaRelacion({ idRol: "", idPermiso: "" });
    setError("");
  };

  const crearRelacion = async (e) => {
    e.preventDefault();

    if (!nuevaRelacion.idRol || !nuevaRelacion.idPermiso) {
      setError("Debe seleccionar un rol y un permiso");
      return;
    }

    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:3000/api/rol-permiso/crear",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(nuevaRelacion),
        },
      );

      if (!response.ok) {
        throw new Error("Error al crear relación");
      }

      await obtenerDatos();
      cerrarModal();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const eliminarRelacion = async (idRol) => {
    if (!window.confirm("¿Está seguro de eliminar esta relación?")) {
      return;
    }

    setCargando(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:3000/api/rol-permiso/eliminar/${idRol}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Error al eliminar relación");
      }

      await obtenerDatos();
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const obtenerNombreRol = (idRol) => {
    const rol = roles.find((r) => r.idRol === idRol);
    return rol ? rol.nombre : `Rol ${idRol}`;
  };

  const obtenerNombrePermiso = (idPermiso) => {
    const permiso = permisos.find((p) => p.idPermiso === idPermiso);
    return permiso ? permiso.nombre : `Permiso ${idPermiso}`;
  };

  return (
    <div className="tab-container">
      <div className="acciones-bar">
        <button onClick={abrirModalCrear} className="btn-primary">
          <Plus size={18} />
          Asignar Permiso a Rol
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
          <p>Cargando relaciones...</p>
        </div>
      ) : (
        <div className="tabla-wrapper">
          <table className="tabla-datos">
            <thead>
              <tr>
                <th>ID Rol</th>
                <th>Nombre del Rol</th>
                <th>ID Permiso</th>
                <th>Nombre del Permiso</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {rolPermisos.length === 0 ? (
                <tr>
                  <td colSpan="5" className="no-datos">
                    No hay relaciones registradas
                  </td>
                </tr>
              ) : (
                rolPermisos.map((rp, index) => (
                  <tr key={index}>
                    <td>{rp.idRol}</td>
                    <td>
                      <span className="badge badge-rol">
                        {obtenerNombreRol(rp.idRol)}
                      </span>
                    </td>
                    <td>{rp.idPermiso}</td>
                    <td>
                      <span className="badge badge-permiso">
                        {obtenerNombrePermiso(rp.idPermiso)}
                      </span>
                    </td>
                    <td className="acciones-cell">
                      <button
                        onClick={() => eliminarRelacion(rp.idRol)}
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
            <h3>Asignar Permiso a Rol</h3>

            <form onSubmit={crearRelacion}>
              <div className="form-field">
                <label>Seleccionar Rol</label>
                <select
                  value={nuevaRelacion.idRol}
                  onChange={(e) =>
                    setNuevaRelacion({
                      ...nuevaRelacion,
                      idRol: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">-- Seleccione un rol --</option>
                  {roles.map((rol) => (
                    <option key={rol.idRol} value={rol.idRol}>
                      {rol.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Seleccionar Permiso</label>
                <select
                  value={nuevaRelacion.idPermiso}
                  onChange={(e) =>
                    setNuevaRelacion({
                      ...nuevaRelacion,
                      idPermiso: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">-- Seleccione un permiso --</option>
                  {permisos.map((permiso) => (
                    <option key={permiso.idPermiso} value={permiso.idPermiso}>
                      {permiso.nombre}
                    </option>
                  ))}
                </select>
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
                      Asignando...
                    </>
                  ) : (
                    "Asignar"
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

export default RolPermisoTab;
