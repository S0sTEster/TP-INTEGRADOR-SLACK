import mongoose from "mongoose";
import ENVIRONMENT from "./environment.config.js";

let connection = null

export default function connectMongoDB () {
    if (!connection) {
        connection = mongoose
            .connect(`${ENVIRONMENT.MONGO_DB_URI}/${ENVIRONMENT.MONGO_DB_NAME}`)
            .then(() => {
                console.log('Conexion a MongoDB exitosa!')
            })
            .catch((error) => {
                connection = null
                throw error
            })
    }

    return connection
}
