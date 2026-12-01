import connectMongoDB from "./config/mongo.config.js";
import express from 'express'
import errorHandlerMiddleware from "./middlewares/error.middleware.js";
import auth_router from "./routes/auth.router.js";
import user_router from "./routes/user.router.js";
import workspace_router from "./routes/workspace.router.js";
import cors from "cors"
import ENVIRONMENT from "./config/environment.config.js";

connectMongoDB()

const app = express();

await connectMongoDB();

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get("/", (request, response) => {
    response.status(200).json({
        message: "API funcionando correctamente"
    });
});

// Rutas
app.use("/api/auth", auth_router);
app.use("/api/users", user_router);
app.use("/api/workspace", workspace_router);

// Middleware de errores
app.use(errorHandlerMiddleware);

export default app;