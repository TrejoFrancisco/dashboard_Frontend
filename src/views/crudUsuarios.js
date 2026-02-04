import { useState } from "react";
import usuarioService from "../services/usuarioService";
import "../css/crudUsuarios.css";
import {
  validarNombre,
  validarTelefono,
  validarFormularioUsuario,
  validarFormularioActualizacion,
} from "../utils/validaciones";

function Dashboard() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    apellidoP: "",
    apellidoM: "",
    telefono: "",
    telefono2: "",
    email: "",
    direccion: "",
    puesto: "",
    password: "",
    idRol: "",
  });
  const [busquedaTelefono, setBusquedaTelefono] = useState("");
  const [modalCrear, setModalCrear] = useState(false);
  const [modalActualizar, setModalActualizar] = useState(false);
  const [showBtn, setShowBtn] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [errores, setErrores] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    let nuevoValor = value;

    if (name === "nombre" || name === "apellidoP" || name === "apellidoM") {
      if (value && !validarNombre(value)) {
        return;
      }
    }

    if (name === "puesto") {
      if (value && !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]*$/.test(value)) {
        return;
      }
    }

    if (name === "telefono" || name === "telefono2") {
      if (value && !validarTelefono(value)) {
        return;
      }
    }

    if (name === "email") {
      if (value.includes(" ")) {
        return;
      }
    }

    setForm({ ...form, [name]: nuevoValor });

    if (errores[name]) {
      setErrores({ ...errores, [name]: "" });
    }
  };

  const resetForm = () => {
    setForm({
      nombre: "",
      apellidoP: "",
      apellidoM: "",
      telefono: "",
      telefono2: "",
      email: "",
      direccion: "",
      puesto: "",
      password: "",
      idRol: "",
    });
    setErrores({});
  };

  const crearUsuario = async () => {
    const { esValido, errores: erroresValidacion } =
      validarFormularioUsuario(form);

    if (!esValido) {
      setErrores(erroresValidacion);
      alert("Por favor, corrija los errores en el formulario");
      return;
    }

    setCargando(true);
    try {
      await usuarioService.crear(form);
      alert("Usuario creado correctamente");
      setModalCrear(false);
      resetForm();
    } catch (error) {
      alert(error.mensaje || "Error al crear usuario");
    } finally {
      setCargando(false);
    }
  };

  const verUsuario = async () => {
    setCargando(true);
    try {
      let data;
      if (busquedaTelefono) {
        data = await usuarioService.verPorTelefono(busquedaTelefono);
      } else {
        data = await usuarioService.verTodos();
      }

      setUsuarios(Array.isArray(data) ? data : [data]);
      setShowBtn(data && (Array.isArray(data) ? data.length > 0 : true));
    } catch (error) {
      setUsuarios([]);
      setShowBtn(false);
      alert(error.mensaje || "Error al buscar usuarios");
    } finally {
      setCargando(false);
    }
  };

  const descargarPDF = async () => {
    setCargando(true);
    try {
      if (busquedaTelefono) {
        await usuarioService.descargarPDFUsuario(busquedaTelefono);
      } else {
        await usuarioService.descargarPDFTodos();
      }
    } catch (error) {
      alert(error.mensaje || "Error al descargar PDF");
    } finally {
      setCargando(false);
    }
  };

  const descargarEXCEL = async () => {
    setCargando(true);
    try {
      if (busquedaTelefono) {
        await usuarioService.descargarExcelUsuario(busquedaTelefono);
      } else {
        await usuarioService.descargarExcelTodos();
      }
    } catch (error) {
      alert(error.mensaje || "Error al descargar Excel");
    } finally {
      setCargando(false);
    }
  };

  const abrirModalActualizar = (usuario) => {
    setForm({
      nombre: usuario.nombre,
      apellidoP: usuario.apellidoP,
      apellidoM: usuario.apellidoM,
      telefono: usuario.telefono,
      telefono2: "",
      email: usuario.email,
      direccion: usuario.direccion,
      puesto: usuario.puesto,
      password: "",
      idRol: usuario.idRol,
    });
    setErrores({});
    setModalActualizar(true);
  };

  const actualizarUsuario = async () => {
    const { esValido, errores: erroresValidacion } =
      validarFormularioActualizacion(form);

    if (!esValido) {
      setErrores(erroresValidacion);
      alert("Por favor, corrija los errores en el formulario");
      return;
    }

    setCargando(true);
    try {
      await usuarioService.actualizar(form.telefono, form);
      alert("Usuario actualizado correctamente");
      setModalActualizar(false);
      resetForm();
      verUsuario();
    } catch (error) {
      alert(error.mensaje || "Error al actualizar usuario");
    } finally {
      setCargando(false);
    }
  };

  const eliminarUsuario = async (telefono) => {
    if (!window.confirm("¿Estás seguro de eliminar este usuario?")) return;

    setCargando(true);
    try {
      await usuarioService.eliminar(telefono);
      setUsuarios(usuarios.filter((u) => u.telefono !== telefono));
      alert("Usuario eliminado correctamente");
    } catch (error) {
      alert(error.mensaje || "Error al eliminar usuario");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="dashboard">
      <div className="card">
        <div className="card-header">
          <h3>Buscar Usuario</h3>
        </div>
        <div className="search-section">
          <input
            placeholder="Buscar por teléfono"
            value={busquedaTelefono}
            onChange={(e) => setBusquedaTelefono(e.target.value)}
            disabled={cargando}
          />
          <button onClick={verUsuario} disabled={cargando}>
            {cargando ? "Buscando..." : "Buscar"}
          </button>
        </div>
      </div>

      <div className="btn-c">
        <button onClick={() => setModalCrear(true)} disabled={cargando}>
          + Nuevo Usuario
        </button>
      </div>

      <div className="card">
        <div className="pdf">
          <h3>Usuarios Encontrados</h3>
          <button
            className="btn-pdff"
            style={{ display: showBtn ? "block" : "none" }}
            onClick={descargarPDF}
            disabled={cargando}
          >
            PDF
          </button>
          <button
            className="btn-excell"
            style={{ display: showBtn ? "block" : "none" }}
            onClick={descargarEXCEL}
            disabled={cargando}
          >
            EXCEL
          </button>
        </div>

        {usuarios.length === 0 ? (
          <p className="no-data">No hay usuarios para mostrar.</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Apellido P</th>
                  <th>Apellido M</th>
                  <th>Teléfono</th>
                  <th>Email</th>
                  <th>Puesto</th>
                  <th>Rol</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.telefono}>
                    <td>{u.nombre}</td>
                    <td>{u.apellidoP}</td>
                    <td>{u.apellidoM}</td>
                    <td>{u.telefono}</td>
                    <td>{u.email}</td>
                    <td>{u.puesto}</td>
                    <td>{u.idRol}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-edit"
                          onClick={() => abrirModalActualizar(u)}
                          disabled={cargando}
                        >
                          Editar
                        </button>
                        <button
                          className="btn-danger"
                          onClick={() => eliminarUsuario(u.telefono)}
                          disabled={cargando}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Crear */}
      {modalCrear && (
        <div className="modal-overlay" onClick={() => setModalCrear(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Crear Nuevo Usuario</h3>
              <button
                className="btn-close"
                onClick={() => {
                  setModalCrear(false);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div>
                  <input
                    name="nombre"
                    placeholder="Nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                    className={errores.nombre ? "input-error" : ""}
                  />
                  {errores.nombre && (
                    <span className="error-text">{errores.nombre}</span>
                  )}
                </div>

                <div>
                  <input
                    name="apellidoP"
                    placeholder="Apellido Paterno"
                    value={form.apellidoP}
                    onChange={handleChange}
                    required
                    className={errores.apellidoP ? "input-error" : ""}
                  />
                  {errores.apellidoP && (
                    <span className="error-text">{errores.apellidoP}</span>
                  )}
                </div>

                <div>
                  <input
                    name="apellidoM"
                    placeholder="Apellido Materno"
                    value={form.apellidoM}
                    onChange={handleChange}
                    className={errores.apellidoM ? "input-error" : ""}
                  />
                  {errores.apellidoM && (
                    <span className="error-text">{errores.apellidoM}</span>
                  )}
                </div>

                <div>
                  <input
                    name="telefono"
                    placeholder="Teléfono"
                    value={form.telefono}
                    onChange={handleChange}
                    required
                    className={errores.telefono ? "input-error" : ""}
                    maxLength="10"
                  />
                  {errores.telefono && (
                    <span className="error-text">{errores.telefono}</span>
                  )}
                </div>

                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className={errores.email ? "input-error" : ""}
                  />
                  {errores.email && (
                    <span className="error-text">{errores.email}</span>
                  )}
                </div>

                <input
                  name="direccion"
                  placeholder="Dirección"
                  value={form.direccion}
                  onChange={handleChange}
                />

                <input
                  name="puesto"
                  placeholder="Puesto"
                  value={form.puesto}
                  onChange={handleChange}
                  className={errores.puesto ? "input-error" : ""}
                />
                {errores.puesto && (
                  <span className="error-text">{errores.puesto}</span>
                )}

                <div>
                  <input
                    name="password"
                    type="password"
                    placeholder="Contraseña (mínimo 8 caracteres)"
                    value={form.password}
                    onChange={handleChange}
                    required
                    className={errores.password ? "input-error" : ""}
                  />
                  {errores.password && (
                    <span className="error-text">{errores.password}</span>
                  )}
                </div>

                <div>
                  <input
                    name="idRol"
                    type="number"
                    placeholder="ID Rol"
                    value={form.idRol}
                    onChange={handleChange}
                    required
                    className={errores.idRol ? "input-error" : ""}
                  />
                  {errores.idRol && (
                    <span className="error-text">{errores.idRol}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn-cancel"
                onClick={() => {
                  setModalCrear(false);
                  resetForm();
                }}
                disabled={cargando}
              >
                Cancelar
              </button>
              <button onClick={crearUsuario} disabled={cargando}>
                {cargando ? "Creando..." : "Crear Usuario"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Actualizar */}
      {modalActualizar && (
        <div
          className="modal-overlay"
          onClick={() => setModalActualizar(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Actualizar Usuario</h3>
              <button
                className="btn-close"
                onClick={() => {
                  setModalActualizar(false);
                  resetForm();
                }}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div>
                  <input
                    name="nombre"
                    placeholder="Nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    className={errores.nombre ? "input-error" : ""}
                  />
                  {errores.nombre && (
                    <span className="error-text">{errores.nombre}</span>
                  )}
                </div>

                <div>
                  <input
                    name="apellidoP"
                    placeholder="Apellido Paterno"
                    value={form.apellidoP}
                    onChange={handleChange}
                    className={errores.apellidoP ? "input-error" : ""}
                  />
                  {errores.apellidoP && (
                    <span className="error-text">{errores.apellidoP}</span>
                  )}
                </div>

                <div>
                  <input
                    name="apellidoM"
                    placeholder="Apellido Materno"
                    value={form.apellidoM}
                    onChange={handleChange}
                    className={errores.apellidoM ? "input-error" : ""}
                  />
                  {errores.apellidoM && (
                    <span className="error-text">{errores.apellidoM}</span>
                  )}
                </div>

                <input
                  name="telefono"
                  placeholder="Teléfono Actual"
                  value={form.telefono}
                  disabled
                  maxLength="10"
                />

                <div>
                  <input
                    name="telefono2"
                    placeholder="Nuevo Teléfono (opcional)"
                    value={form.telefono2}
                    onChange={handleChange}
                    className={errores.telefono2 ? "input-error" : ""}
                    maxLength="10"
                  />
                  {errores.telefono2 && (
                    <span className="error-text">{errores.telefono2}</span>
                  )}
                </div>

                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className={errores.email ? "input-error" : ""}
                  />
                  {errores.email && (
                    <span className="error-text">{errores.email}</span>
                  )}
                </div>

                <input
                  name="direccion"
                  placeholder="Dirección"
                  value={form.direccion}
                  onChange={handleChange}
                />

                <div>
                  <input
                    name="puesto"
                    placeholder="Puesto"
                    value={form.puesto}
                    onChange={handleChange}
                    className={errores.puesto ? "input-error" : ""}
                  />
                  {errores.puesto && (
                    <span className="error-text">{errores.puesto}</span>
                  )}
                </div>

                <div>
                  <input
                    name="password"
                    type="password"
                    placeholder="Nueva Contraseña (opcional)"
                    value={form.password}
                    onChange={handleChange}
                    className={errores.password ? "input-error" : ""}
                  />
                  {errores.password && (
                    <span className="error-text">{errores.password}</span>
                  )}
                </div>

                <div>
                  <input
                    name="idRol"
                    type="number"
                    placeholder="ID Rol"
                    value={form.idRol}
                    onChange={handleChange}
                    className={errores.idRol ? "input-error" : ""}
                  />
                  {errores.idRol && (
                    <span className="error-text">{errores.idRol}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn-cancel"
                onClick={() => {
                  setModalActualizar(false);
                  resetForm();
                }}
                disabled={cargando}
              >
                Cancelar
              </button>
              <button onClick={actualizarUsuario} disabled={cargando}>
                {cargando ? "Actualizando..." : "Actualizar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
