import { useState } from "react";
import { Calendar, Download, FileSpreadsheet, Loader2 } from "lucide-react";
import reporteService from "../services/reporteService";
import "../css/reportes.css";

function Reportes() {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [cargando, setCargando] = useState(false);
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");
  const [tablaActiva, setTablaActiva] = useState("principal");

  const convertirFecha = (fechaISO) => {
    const fecha = new Date(fechaISO + "T00:00:00");
    const mes = fecha.getMonth() + 1;
    const dia = fecha.getDate();
    const año = fecha.getFullYear();
    return `${mes}/${dia}/${año}`;
  };

  const obtenerReporte = async () => {
    if (!fechaInicio || !fechaFin) {
      setError("Por favor seleccione ambas fechas");
      return;
    }

    setCargando(true);
    setError("");
    setDatos(null);

    try {
      const data = await reporteService.obtenerReporteCompleto(
        convertirFecha(fechaInicio),
        convertirFecha(fechaFin),
      );

      setDatos(data);
      setTablaActiva("principal");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const descargarExcel = async () => {
    if (!fechaInicio || !fechaFin) {
      setError("Por favor seleccione ambas fechas");
      return;
    }

    setCargando(true);
    setError("");

    try {
      await reporteService.descargarExcel(
        convertirFecha(fechaInicio),
        convertirFecha(fechaFin),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const renderTabla = () => {
    if (!datos) return null;

    let datosTabla = [];
    let titulo = "";

    switch (tablaActiva) {
      case "principal":
        datosTabla = datos.reportePrincipal || [];
        titulo = "Reporte Principal";
        break;
      case "ultimoPaso":
        datosTabla = datos.ultimoPaso || [];
        titulo = "Último Paso";
        break;
      case "terminacionIVR":
        datosTabla = datos.terminacionIVR || [];
        titulo = "Terminación IVR";
        break;
      case "abandonadas":
        datosTabla = datos.abandonadas || [];
        titulo = "Abandonadas Detalle";
        break;
      default:
        datosTabla = datos.reportePrincipal || [];
        titulo = "Reporte Principal";
    }

    if (datosTabla.length === 0) {
      return (
        <div className="no-datos">
          <p>No hay datos disponibles para esta tabla</p>
        </div>
      );
    }

    const columnas = Object.keys(datosTabla[0]);

    return (
      <div className="tabla-container">
        <h3>{titulo}</h3>
        <div className="tabla-scroll">
          <table className="tabla-reporte">
            <thead>
              <tr>
                {columnas.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {datosTabla.map((fila, index) => (
                <tr
                  key={index}
                  className={fila.HORA === null ? "fila-total" : ""}
                >
                  {columnas.map((col) => (
                    <td key={col}>
                      {fila[col] !== null ? fila[col] : "TOTAL"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="reportes-container">
      <div className="reportes-header">
        <h2>Generador de Reportes</h2>
        <p>Seleccione un rango de fechas para generar el reporte</p>
      </div>

      <div className="filtros-section">
        <div className="fecha-grupo">
          <label>
            <Calendar size={18} />
            Fecha Inicio
          </label>
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="input-fecha"
          />
        </div>

        <div className="fecha-grupo">
          <label>
            <Calendar size={18} />
            Fecha Fin
          </label>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="input-fecha"
          />
        </div>

        <button
          onClick={obtenerReporte}
          disabled={cargando}
          className="btn-generar"
        >
          {cargando ? (
            <>
              <Loader2 className="spinner" size={18} />
              Generando...
            </>
          ) : (
            "Generar Reporte"
          )}
        </button>
      </div>

      {error && (
        <div className="alert alert-error">
          <p>{error}</p>
        </div>
      )}

      {datos && (
        <>
          <div className="acciones-section">
            <h3>Descargar Reporte</h3>
            <div className="botones-descarga">
              <button
                onClick={descargarExcel}
                disabled={cargando}
                className="btn-descarga btn-excel"
              >
                <FileSpreadsheet size={18} />
                Descargar Excel
              </button>
            </div>
          </div>

          <div className="tabs-section">
            <div className="tabs-header">
              <button
                className={`tab ${tablaActiva === "principal" ? "activo" : ""}`}
                onClick={() => setTablaActiva("principal")}
              >
                Reporte Principal
                <span className="badge">
                  {datos.reportePrincipal?.length || 0}
                </span>
              </button>
              {datos.ultimoPaso && datos.ultimoPaso.length > 0 && (
                <button
                  className={`tab ${tablaActiva === "ultimoPaso" ? "activo" : ""}`}
                  onClick={() => setTablaActiva("ultimoPaso")}
                >
                  Último Paso
                  <span className="badge">{datos.ultimoPaso.length}</span>
                </button>
              )}
              {datos.terminacionIVR && datos.terminacionIVR.length > 0 && (
                <button
                  className={`tab ${tablaActiva === "terminacionIVR" ? "activo" : ""}`}
                  onClick={() => setTablaActiva("terminacionIVR")}
                >
                  Terminación IVR
                  <span className="badge">{datos.terminacionIVR.length}</span>
                </button>
              )}
              {datos.abandonadas && datos.abandonadas.length > 0 && (
                <button
                  className={`tab ${tablaActiva === "abandonadas" ? "activo" : ""}`}
                  onClick={() => setTablaActiva("abandonadas")}
                >
                  Abandonadas
                  <span className="badge">{datos.abandonadas.length}</span>
                </button>
              )}
            </div>

            <div className="tab-content">{renderTabla()}</div>
          </div>
        </>
      )}
    </div>
  );
}

export default Reportes;
