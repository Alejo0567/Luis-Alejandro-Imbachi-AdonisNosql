import  Route  from "@adonisjs/core/services/router";
import RolController from "../../app/controllers/RolController.js";

const rol = new RolController()

Route.post('/rol', rol.guardar)
Route.get('/rol', rol.traerDatos)
Route.get('/rol/:id', rol.busquedaId)
Route.put('/rol/:id', rol.actualizar)
Route.delete('/rol/:id', rol.eliminar)
