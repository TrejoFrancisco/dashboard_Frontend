export const validarNombre = (valor) => {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  return regex.test(valor);
};

export const validarTelefono = (valor) => {
  const regex = /^[0-9]+$/;
  return regex.test(valor);
};

export const validarEmail = (valor) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(valor) && !valor.includes(" ");
};

export const validarPassword = (valor) => {
  return valor.length >= 8;
};

export const validarPuesto = (valor) => {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  return regex.test(valor);
};

export const validarRequerido = (valor) => {
  return valor && valor.trim() !== "";
};

export const validarFormularioUsuario = (form) => {
  const errores = {};

  if (!validarRequerido(form.nombre)) {
    errores.nombre = "El nombre es requerido";
  } else if (!validarNombre(form.nombre)) {
    errores.nombre = "El nombre solo puede contener letras y espacios";
  }

  if (!validarRequerido(form.apellidoP)) {
    errores.apellidoP = "El apellido paterno es requerido";
  } else if (!validarNombre(form.apellidoP)) {
    errores.apellidoP = "El apellido solo puede contener letras y espacios";
  }

  if (form.apellidoM && !validarNombre(form.apellidoM)) {
    errores.apellidoM = "El apellido solo puede contener letras y espacios";
  }

  if (!validarRequerido(form.telefono)) {
    errores.telefono = "El teléfono es requerido";
  } else if (!validarTelefono(form.telefono)) {
    errores.telefono = "El teléfono solo puede contener números";
  }

  if (!validarRequerido(form.email)) {
    errores.email = "El email es requerido";
  } else if (!validarEmail(form.email)) {
    errores.email = "El formato del email es inválido o contiene espacios";
  }

  if (!validarRequerido(form.password)) {
    errores.password = "La contraseña es requerida";
  } else if (!validarPassword(form.password)) {
    errores.password = "La contraseña debe tener al menos 8 caracteres";
  }

  if (!validarRequerido(form.idRol)) {
    errores.idRol = "El rol es requerido";
  }

  if (form.puesto && !validarPuesto(form.puesto)) {
    errores.puesto = "El puesto solo puede contener letras y espacios";
  }

  return {
    esValido: Object.keys(errores).length === 0,
    errores,
  };
};

export const validarFormularioActualizacion = (form) => {
  const errores = {};

  if (form.nombre && !validarNombre(form.nombre)) {
    errores.nombre = "El nombre solo puede contener letras y espacios";
  }

  if (form.apellidoP && !validarNombre(form.apellidoP)) {
    errores.apellidoP = "El apellido solo puede contener letras y espacios";
  }

  if (form.apellidoM && !validarNombre(form.apellidoM)) {
    errores.apellidoM = "El apellido solo puede contener letras y espacios";
  }

  if (form.telefono2 && !validarTelefono(form.telefono2)) {
    errores.telefono2 = "El teléfono solo puede contener números";
  }

  if (form.email && !validarEmail(form.email)) {
    errores.email = "El formato del email es inválido o contiene espacios";
  }

  if (form.password && !validarPassword(form.password)) {
    errores.password = "La contraseña debe tener al menos 8 caracteres";
  }

  if (form.puesto && !validarPuesto(form.puesto)) {
    errores.puesto = "El puesto solo puede contener letras y espacios";
  }

  return {
    esValido: Object.keys(errores).length === 0,
    errores,
  };
};
