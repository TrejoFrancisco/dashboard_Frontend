import { useState } from "react";
import { Shield, Key, Link } from "lucide-react";
import PermisosTab from "./tabs/PermisosTab";
import RolesTab from "./tabs/RolesTab";
import RolPermisoTab from "./tabs/RolPermisoTab";
import "../css/gestion-permisos-roles.css";

function GestionPermisosRoles() {
  const [tabActiva, setTabActiva] = useState("permisos");

  const tabs = [
    {
      id: "permisos",
      nombre: "Permisos",
      icono: Key,
    },
    {
      id: "roles",
      nombre: "Roles",
      icono: Shield,
    },
    {
      id: "rol-permiso",
      nombre: "Asignar Permisos",
      icono: Link,
    },
  ];

  const renderContenido = () => {
    switch (tabActiva) {
      case "permisos":
        return <PermisosTab />;
      case "roles":
        return <RolesTab />;
      case "rol-permiso":
        return <RolPermisoTab />;
      default:
        return <PermisosTab />;
    }
  };

  return (
    <div className="gestion-container">
      {/*
        <div className="gestion-header">
          <div className="header-content">
            <Shield size={32} className="header-icon" />
            <div>
              <h2>Gestión de Permisos y Roles</h2>
              <p>Administra permisos, roles y sus relaciones</p>
            </div>
          </div>
        </div>
     */}
      <div className="tabs-navigation">
        {tabs.map((tab) => {
          const Icono = tab.icono;
          return (
            <button
              key={tab.id}
              className={`tab-button ${tabActiva === tab.id ? "activo" : ""}`}
              onClick={() => setTabActiva(tab.id)}
            >
              <Icono size={20} />
              <div className="tab-info">
                <span className="tab-nombre">{tab.nombre}</span>
                <span className="tab-descripcion">{tab.descripcion}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="tab-contenido">{renderContenido()}</div>
    </div>
  );
}

export default GestionPermisosRoles;
