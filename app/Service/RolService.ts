import Roles, {IRol} from '../Models/Roles.js'

class RolService {
    async guardar(data:IRol) {
    return Roles.create(data)
    }
async traerDatos() {
    return await Roles.find()
}
async busqueda(id:any) {
    return await Roles.findById(id)
}
async actualizar(id:string,data:IRol) {
    return await Roles.findByIdAndUpdate(id,data, {new: true})
}
async eliminar(id:string){
    return await Roles.findByIdAndDelete(id)
}
}
export default RolService