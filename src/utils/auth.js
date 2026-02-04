import { jwtDecode } from "jwt-decode";

export const authHelpers = {
  decodificarToken: (token) => {
    try {
      return jwtDecode(token);
    } catch (error) {
      console.error("Error al decodificar token:", error);
      return null;
    }
  },

  tokenExpirado: (token) => {
    try {
      const decoded = jwtDecode(token);
      const ahora = Date.now() / 1000;
      return decoded.exp < ahora;
    } catch (error) {
      return true;
    }
  },

  obtenerInfoUsuario: () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      return jwtDecode(token);
    } catch (error) {
      return null;
    }
  },

  tieneRol: (rolRequerido) => {
    const usuario = authHelpers.obtenerInfoUsuario();
    return usuario && usuario.idRol === rolRequerido;
  },

  esAdmin: () => {
    return authHelpers.tieneRol(1);
  },
};

export default authHelpers;
