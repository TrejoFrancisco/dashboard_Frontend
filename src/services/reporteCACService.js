import API from "./api";

const reporteCACService = {
  descargarExcelCAC: async (fechaInicio, fechaFin) => {
    try {
      const response = await API.post(
        "/reporte-cac/excel",
        {
          fechaInicio,
          fechaFin,
        },
        {
          responseType: "blob",
          timeout: 300000,
        },
      );

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte_encuesta_cac_${fechaInicio.replace(/\//g, "-")}_${fechaFin.replace(/\//g, "-")}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { success: true, mensaje: "Excel CAC descargado correctamente" };
    } catch (error) {
      console.error("Error detallado CAC:", error);
      throw new Error(
        error.response?.data?.mensaje ||
          error.message ||
          "Error al descargar el Excel CAC",
      );
    }
  },

  descargarExcelCFE: async (fechaInicio, fechaFin) => {
    try {
      const response = await API.post(
        "/reporte-cfe/excel",
        {
          fechaInicio,
          fechaFin,
        },
        {
          responseType: "blob",
          timeout: 600000,
        },
      );

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte_encuesta_cfe_${fechaInicio.replace(/\//g, "-")}_${fechaFin.replace(/\//g, "-")}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { success: true, mensaje: "Excel CFE descargado correctamente" };
    } catch (error) {
      console.error("Error detallado CFE:", error);
      throw new Error(
        error.response?.data?.mensaje ||
          error.message ||
          "Error al descargar el Excel CFE",
      );
    }
  },

  descargarExcelILLA: async (fechaInicio, fechaFin) => {
    try {
      const response = await API.post(
        "/reporte-illa/excel",
        {
          fechaInicio,
          fechaFin,
        },
        {
          responseType: "blob",
          timeout: 400000,
        },
      );

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `reporte_illa_${fechaInicio.replace(/\//g, "-")}_${fechaFin.replace(/\//g, "-")}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { success: true, mensaje: "Excel ILLA descargado correctamente" };
    } catch (error) {
      console.error("Error detallado ILLA:", error);
      throw new Error(
        error.response?.data?.mensaje ||
          error.message ||
          "Error al descargar el Excel ILLA",
      );
    }
  },
};

export default reporteCACService;
