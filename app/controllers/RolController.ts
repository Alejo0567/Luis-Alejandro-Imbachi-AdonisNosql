import RolService from "../Service/RolService.js";

const rolservice = new RolService()

class  RolController{
    async guardar({ request, response }) {
    const {nombre, descripcion}=request.body()
    const nuevo = await rolservice.guardar({nombre, descripcion})
    return response.json(nuevo)
    }
    async traerDatos({ response }) {
    const usuarios = await rolservice.traerDatos();
    return response.json(usuarios);
    }
    async busquedaId({ params, response }) {
    const usuario = await rolservice.busqueda(params.id);
    return response.json(usuario);
    }
    async actualizar({ params, request, response }) {
    const data = request.body();
    const usuario = await rolservice.actualizar(params.id, data);

    if (usuario) {
    return response.json({ mensaje: 'Rol actualizado'});
    } else {
    return response.json({ mensaje: 'No se actualizó el rol' });
  }
}
    async eliminar({ params, response }) {
  const eliminado = await rolservice.eliminar(params.id);

    if (eliminado) {
    return response.json({ mensaje: 'Rol eliminado' });
  } else {
    return response.json({ mensaje: 'No se eliminó el rol' });
  }
}
}
export default RolController