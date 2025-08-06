import { Document, Schema, Types } from "mongoose";
import mongoose from "mongoose";

export type IUsers = Document & {
  nombre: string;
  email: string;
  edad: number;
  rol?: Types.ObjectId;
  password: string; // NUEVO
};

const userSchema = new Schema<IUsers>({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  edad: { type: Number },
  rol: { type: Schema.Types.ObjectId, ref: 'Roles' },
  password: { type: String, required: true } // NUEVO
});

export default mongoose.model<IUsers>('Users', userSchema);
