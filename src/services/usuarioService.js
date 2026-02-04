import API from "./api";

export const usuarioService = {
  crear: async (datosUsuario) => {
    try {
      const response = await API.post("/usuarios/crear", datosUsuario);
      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al crear usuario" };
    }
  },

  verTodos: async () => {
    try {
      const response = await API.get("/usuarios/ver");
      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al obtener usuarios" };
    }
  },

  verPorTelefono: async (telefono) => {
    try {
      const response = await API.get(`/usuarios/ver/${telefono}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al obtener usuario" };
    }
  },

  actualizar: async (telefono, datosUsuario) => {
    try {
      const response = await API.put(
        `/usuarios/actualizar/${telefono}`,
        datosUsuario,
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al actualizar usuario" };
    }
  },

  eliminar: async (telefono) => {
    try {
      const response = await API.delete(`/usuarios/eliminar/${telefono}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al eliminar usuario" };
    }
  },

  descargarPDFTodos: async () => {
    try {
      const response = await API.get("/usuarios/ver/pdf", {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "usuarios.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { mensaje: "PDF descargado correctamente" };
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al descargar PDF" };
    }
  },

  descargarPDFUsuario: async (telefono) => {
    try {
      const response = await API.get(`/usuarios/ver/${telefono}/pdf`, {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `usuario_${telefono}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { mensaje: "PDF descargado correctamente" };
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al descargar PDF" };
    }
  },

  descargarExcelTodos: async () => {
    try {
      const response = await API.get("/usuarios/ver/excel", {
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "usuarios.xlsx";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { mensaje: "Excel descargado correctamente" };
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al descargar Excel" };
    }
  },

  descargarExcelUsuario: async (telefono) => {
    try {
      const response = await API.get(`/usuarios/ver/${telefono}/excel`, {
        responseType: "blob",
      });

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `usuario_${telefono}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      return { mensaje: "Excel descargado correctamente" };
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al descargar Excel" };
    }
  },
};

export default usuarioService;
