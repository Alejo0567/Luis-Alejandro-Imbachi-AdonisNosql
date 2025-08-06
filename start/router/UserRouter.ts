import Route from "@adonisjs/core/services/router";
import UserController from "../../app/controllers/UserController.js";
import AuthJwt from '../../app/middleware/AuthJwt.js';

const user = new UserController();
const auth = new AuthJwt();

Route.post('/user', user.guardar);
Route.post('/login', user.login);


Route.group(() => {
  Route.get('/user', user.traerDatos);
  Route.get('/user/:id', user.busquedaId);
  Route.put('/user/:id', user.actualizar);
  Route.delete('/user/:id', user.eliminar);
  Route.get('/user-con-rol', user.traerConRol);
}).middleware(auth.handle.bind(auth)); 
