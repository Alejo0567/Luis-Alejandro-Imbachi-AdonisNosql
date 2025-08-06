// Configuracion BD Mongo

import mongoose from "mongoose";

export default async function connectMongo() {
    try {
        await mongoose.connect('mongodb://localhost:27017/appnosql')
        console.log("Concectado")
    }
    catch (e) {
        console.log("Error al conectarse"+e.message)
    }
}