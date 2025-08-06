import Users, { IUsers } from '../Models/Users.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const SECRET = process.env.jwt_secret || 'secreto123';

class UserService {
  async guardar(data: IUsers) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    data.password = hashedPassword;
    await Users.create(data);
    return { mensaje: "Usuario registrado" };
  }

  async login(email: string, password: string) {
    const user = await Users.findOne({ email }).populate('rol');
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    const token = jwt.sign(
      { id: user._id, email: user.email, rol: user.rol },
      SECRET,
      { expiresIn: '1h' }
    );

    return { token, user };
  }

  async traerDatos() {
    return Users.find();
  }

  async busqueda(id: string) {
    return Users.findById(id);
  }

  async actualizar(id: string, data: IUsers) {
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }
    return Users.findByIdAndUpdate(id, data, { new: true });
  }

  async eliminar(id: string) {
    return Users.findByIdAndDelete(id);
  }

  async traerConRol() {
    return Users.find().populate('rol');
  }
}

export default UserService;
