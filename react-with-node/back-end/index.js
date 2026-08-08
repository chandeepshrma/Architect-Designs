import express from "express";
import dotEnv from "dotenv";
import morgan from "morgan";
import cors from "cors";
import userRoutes from "./routes/user.routing.js"
import authRoutes from "./routes/auth.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import connectDB from "./config/db.js";

dotEnv.config({path: "./config/.env"});

connectDB();

// creating and application with express
const app = express();

// defining port
const PORT = process.env.PORT;

// middleware
app.use(morgan("dev"))
app.use(cors());
app.use(express.json());

// swagger ui
app.use('/api-docs', swaggerUi.serve);
app.get('/api-docs', swaggerUi.setup(swaggerSpec));

// using routes
app.use("/api/user", userRoutes);
app.use("/api/auth", authRoutes);

// creating server
app.listen(PORT, ()=>{
  console.log(`Server is running on ${PORT}`);
  console.log(`Swagger UI: http://localhost:${PORT}/api-docs`);
})