import API from "./api";

const reporteService = {
  obtenerReporteCompleto: async (fechaInicio, fechaFin) => {
    try {
      const response = await API.post("/reportes", {
        fechaInicio,
        fechaFin,
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.mensaje || "Error al obtener el reporte",
      );
    }
  },

  obtenerReportePrincipal: async (fechaInicio, fechaFin) => {
    try {
      const response = await API.post("/reportes/principal", {
        fechaInicio,
        fechaFin,
      });
      return response.data;
    } catch (error) {
      throw new Error(
        error.response?.data?.mensaje ||
          "Error al obtener el reporte principal",
      );
    }
  },

  descargarExcel: async (fechaInicio, fechaFin) => {
    try {
      const response = await API.post(
        "/reportes/excel",
        {
          fechaInicio,
          fechaFin,
        },
        {
          responseType: "blob",
        },
      );

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte_${fechaInicio.replace(/\//g, "-")}_${fechaFin.replace(/\//g, "-")}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { success: true, mensaje: "Excel descargado correctamente" };
    } catch (error) {
      throw new Error(
        error.response?.data?.mensaje || "Error al descargar el Excel",
      );
    }
  },
};

export default reporteService;
