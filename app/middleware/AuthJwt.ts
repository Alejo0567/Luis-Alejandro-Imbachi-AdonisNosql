import jwt from 'jsonwebtoken';

const SECRET = process.env.jwt_secret || 'secreto123';

export default class AuthJwt {
  async handle({ request, response }, next) {
    const authheader = request.header('Authorization');
    if (!authheader) {
      return response.unauthorized({ msj: "Token obligatorio" });
    }

    const token = authheader.replace('Bearer', '').trim();

    try {
      const jwtcoded = jwt.verify(token, SECRET);
      request.updateBody({ authUser: jwtcoded });
      await next();
    } catch (error) {
      return response.unauthorized({ msj: "Token inválido" });
    }
  }
}
