import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Users,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  FileChartPie,
} from "lucide-react";
import authService from "../services/authService";
import authHelpers from "../utils/auth";
import GestionUsuarios from "./crudUsuarios";
import GestionPermisosRoles from "./GestionPermisosRoles";
import ReportesCAC from "./reporteCAC";
import "../css/dashboardPrincipal.css";

function DashboardPrincipal() {
  const [paginaActiva, setPaginaActiva] = useState("inicio");
  const [menuAbierto, setMenuAbierto] = useState(true);
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const verificarAutenticacion = async () => {
      if (!authService.estaAutenticado()) {
        alert("Debe iniciar sesión");
        navigate("/");
        return;
      }
      const infoUsuario = authHelpers.obtenerInfoUsuario();
      if (infoUsuario) {
        setUsuario(infoUsuario);
      } else {
        alert("Sesión inválida");
        authService.logout();
        navigate("/");
      }
    };

    verificarAutenticacion();
  }, [navigate]);

  const handleLogout = () => {
    if (window.confirm("¿Estás seguro de cerrar sesión?")) {
      authService.logout();
      navigate("/");
    }
  };

  const menuItems = [
    { id: "inicio", nombre: "Inicio", icono: Home },
    { id: "usuarios", nombre: "Gestionar Usuarios", icono: Users },
    ...(usuario?.idRol === 1
      ? [
          {
            id: "permisos-roles",
            nombre: "Permisos y Roles",
            icono: ShieldCheck,
          },
        ]
      : []),
    { id: "reporteCAC", nombre: "Reportes", icono: FileChartPie },
  ];

  const renderContenido = () => {
    switch (paginaActiva) {
      case "inicio":
        return <PaginaInicio usuario={usuario} />;
      case "usuarios":
        return <GestionUsuarios />;
      case "permisos-roles":
        return usuario?.idRol === 1 ? (
          <GestionPermisosRoles />
        ) : (
          <PaginaInicio usuario={usuario} />
        );
      case "reporteCAC":
        return <ReportesCAC />;
      default:
        return <PaginaInicio usuario={usuario} />;
    }
  };

  return (
    <div className="dashboard-container">
      <aside className={`sidebar ${menuAbierto ? "abierto" : "cerrado"}`}>
        <div className="sidebar-header">
          <h2>{menuAbierto && "Dashboard"}</h2>
          <button
            className="toggle-menu"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            {menuAbierto ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icono = item.icono;
            return (
              <button
                key={item.id}
                className={`nav-item ${paginaActiva === item.id ? "activo" : ""}`}
                onClick={() => setPaginaActiva(item.id)}
              >
                <Icono size={20} />
                {menuAbierto && <span>{item.nombre}</span>}
              </button>
            );
          })}
          <button className="nav-item logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            {menuAbierto && <span>Cerrar Sesión</span>}
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="avatar">
              {usuario?.nombre?.substring(0, 1).toUpperCase() || ""}
              {usuario?.apellidoP?.substring(0, 1).toUpperCase() || "U"}
            </div>
            {menuAbierto && (
              <div className="user-details">
                <p className="user-name">
                  {usuario?.nombre && usuario?.apellidoP
                    ? `${usuario.nombre} ${usuario.apellidoP}`
                    : "Usuario"}
                </p>
                <p className="user-role">
                  {usuario?.puesto || "Rol no asignado"}
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h1>
            {menuItems.find((item) => item.id === paginaActiva)?.nombre ||
              "Inicio"}
          </h1>
        </header>

        <div className="content-area">{renderContenido()}</div>
      </main>
    </div>
  );
}

function PaginaInicio() {
  return (
    <div className="pagina-inicio">
      <div className="welcome-section">
        <p>INFO</p>
      </div>
    </div>
  );
}

export default DashboardPrincipal;
