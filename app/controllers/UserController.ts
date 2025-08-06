import UserService from "../Service/UserService.js";

const userservice = new UserService();

class UserController {
  // Registrar usuario
  async guardar({ request, response }) {
    const { nombre, email, edad, rol, password } = request.body();

    await userservice.guardar({ nombre, email, edad, rol, password });
    return response.json({ mensaje: "Usuario registrado" });
  }

  // Iniciar sesión
  async login({ request, response }) {
    const { email, password } = request.body();

    const result = await userservice.login(email, password);

    if (!result) {
      return response.json({ mensaje: "Credenciales inválidas" });
    }

    return response.json(result); // { token, user }
  }

  async traerDatos({ response }) {
    const usuarios = await userservice.traerDatos();
    return response.json(usuarios);
  }

  async busquedaId({ params, response }) {
    const usuario = await userservice.busqueda(params.id);
    return response.json(usuario);
  }

  async actualizar({ params, request, response }) {
  const data = request.body();
  console.log("Datos recibidos para actualizar:", data);

  const usuario = await userservice.actualizar(params.id, data);

  if (usuario) {
    return response.json({ mensaje: "Usuario actualizado" });
  } else {
    return response.json({ mensaje: "No se actualizó el usuario" });
  }
}

  async eliminar({ params, response }) {
    const eliminado = await userservice.eliminar(params.id);

    if (eliminado) {
      return response.json({ mensaje: "Usuario eliminado" });
    } else {
      return response.json({ mensaje: "No se eliminó el usuario" });
    }
  }

  async traerConRol({ response }) {
    const datos = await userservice.traerConRol();
    return response.json(datos);
  }
}

export default UserController;
