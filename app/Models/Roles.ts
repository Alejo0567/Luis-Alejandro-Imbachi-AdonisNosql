import { Document, Schema } from "mongoose";
import mongoose from "mongoose";

export type IRol=Document &{
    nombre: string
    descripcion: string
}

const userShema=new Schema<IRol>({
    nombre:{ type:String, required:true },
    descripcion:{ type:String }
})
export default mongoose.model<IRol>('Roles',userShema)