import mongoose from "mongoose";



const DB_USER = "admin"; // Usuario de MongoDB
const DB_PASSWORD = "12345"; // Contraseña del usuario
const DB_HOST = "10.132.16.105"; // O IP del servidor MongoDB
const DB_PORT = "27017"; // Puerto en el que corre MongoDB
const DB_NAME = "Pedidos"; // Nombre de la base de datos

const mongoURI = 'mongodb://admin:12345@10.132.16.105:27017/Pedidos?authSource=admin';
export const connectDB = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("DB is connected");
        console.log(mongoURI);
    } catch (error) {
        console.error("Error connecting to DB",error);
    }
    
};


