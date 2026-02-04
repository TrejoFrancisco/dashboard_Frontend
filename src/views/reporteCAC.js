import { useState } from "react";
import { Calendar, FileSpreadsheet, Loader2, Download } from "lucide-react";
import reporteCACService from "../services/reporteCACService";
import "../css/reportes.css";

function ReportesCAC() {
  const [reportes, setReportes] = useState({
    CAC: { fechaInicio: "", fechaFin: "", cargando: false },
    CFE: { fechaInicio: "", fechaFin: "", cargando: false },
    ILLA: { fechaInicio: "", fechaFin: "", cargando: false },
  });

  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const convertirFecha = (fechaISO) => {
    const fecha = new Date(fechaISO + "T00:00:00");
    const mes = fecha.getMonth() + 1;
    const dia = fecha.getDate();
    const año = fecha.getFullYear();
    return `${mes}/${dia}/${año}`;
  };

  const actualizarFecha = (tipo, campo, valor) => {
    setReportes((prev) => ({
      ...prev,
      [tipo]: {
        ...prev[tipo],
        [campo]: valor,
      },
    }));
  };

  const descargarReporte = async (tipo) => {
    const reporte = reportes[tipo];

    if (!reporte.fechaInicio || !reporte.fechaFin) {
      setError(`Por favor seleccione ambas fechas para el reporte ${tipo}`);
      return;
    }

    setReportes((prev) => ({
      ...prev,
      [tipo]: { ...prev[tipo], cargando: true },
    }));
    setError("");
    setMensaje("");

    try {
      const servicios = {
        CAC: reporteCACService.descargarExcelCAC,
        CFE: reporteCACService.descargarExcelCFE,
        ILLA: reporteCACService.descargarExcelILLA,
      };

      await servicios[tipo](
        convertirFecha(reporte.fechaInicio),
        convertirFecha(reporte.fechaFin),
      );

      setMensaje(`Reporte ${tipo} descargado exitosamente`);
      setTimeout(() => setMensaje(""), 3000);
    } catch (err) {
      setError(
        err.message ||
          `Error al descargar el reporte ${tipo}. Intente con un rango de fechas más pequeño.`,
      );
    } finally {
      setReportes((prev) => ({
        ...prev,
        [tipo]: { ...prev[tipo], cargando: false },
      }));
    }
  };

  const reportesConfig = [
    {
      tipo: "CAC",
      titulo: "Reporte Encuesta CAC",
      color: "#4f46e5",
    },
    {
      tipo: "CFE",
      titulo: "Reporte Encuesta CFE",
      color: "#059669",
    },
    {
      tipo: "ILLA",
      titulo: "Reporte ILLA",
      color: "#dc2626",
    },
  ];

  return (
    <div className="reportes-container">
      <div className="reportes-intro">
        <h1>Generación de Reportes</h1>
      </div>

      <div className="reportes-grid">
        {reportesConfig.map(({ tipo, titulo, descripcion, color }) => {
          const reporte = reportes[tipo];
          return (
            <div key={tipo} className="reporte-card">
              <div
                className="reporte-header"
                style={{ borderLeftColor: color }}
              >
                <div
                  className="reporte-icon"
                  style={{ backgroundColor: color }}
                >
                  <FileSpreadsheet size={24} />
                </div>
                <div className="reporte-info">
                  <h3>{titulo}</h3>
                  <p>{descripcion}</p>
                </div>
              </div>

              <div className="reporte-body">
                <div className="fecha-inputs">
                  <div className="input-group">
                    <label>
                      <Calendar size={16} />
                      <span>Fecha Inicio</span>
                    </label>
                    <input
                      type="date"
                      value={reporte.fechaInicio}
                      onChange={(e) =>
                        actualizarFecha(tipo, "fechaInicio", e.target.value)
                      }
                      disabled={reporte.cargando}
                    />
                  </div>

                  <div className="input-group">
                    <label>
                      <Calendar size={16} />
                      <span>Fecha Fin</span>
                    </label>
                    <input
                      type="date"
                      value={reporte.fechaFin}
                      onChange={(e) =>
                        actualizarFecha(tipo, "fechaFin", e.target.value)
                      }
                      disabled={reporte.cargando}
                    />
                  </div>
                </div>

                <button
                  onClick={() => descargarReporte(tipo)}
                  disabled={reporte.cargando}
                  className="btn-descargar"
                  style={{ backgroundColor: color }}
                >
                  {reporte.cargando ? (
                    <>
                      <Loader2 className="spinner" size={18} />
                      <span>Descargando...</span>
                    </>
                  ) : (
                    <>
                      <Download size={18} />
                      <span>Descargar Reporte</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {error && (
        <div className="alert alert-error">
          <p>{error}</p>
        </div>
      )}

      {mensaje && (
        <div className="alert alert-success">
          <p>{mensaje}</p>
        </div>
      )}
    </div>
  );
}

export default ReportesCAC;
