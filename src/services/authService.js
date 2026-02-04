import API from "./api";

export const authService = {
  login: async (email, password) => {
    try {
      const response = await API.post("/auth/login", { email, password });
      const { token, refreshToken, usuario } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("usuario", JSON.stringify(usuario));

      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al iniciar sesión" };
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("usuario");
  },

  verificarToken: async () => {
    try {
      const response = await API.get("/auth/verify");
      return response.data;
    } catch (error) {
      return { valido: false };
    }
  },

  refreshToken: async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      const response = await API.post("/auth/refresh", { refreshToken });

      const { token } = response.data;
      localStorage.setItem("token", token);

      return response.data;
    } catch (error) {
      throw error.response?.data || { mensaje: "Error al renovar token" };
    }
  },

  getUsuarioActual: () => {
    const usuario = localStorage.getItem("usuario");
    return usuario ? JSON.parse(usuario) : null;
  },

  estaAutenticado: () => {
    return !!localStorage.getItem("token");
  },
};

export default authService;
