import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRegister from "./src/routes/register.js";
import loginUser from "./src/routes/login.js"; 
import wompi from "./src/routes/wompi.js"
import userController from "./src/routes/users.js";
import compra from "./src/routes/compra.js"
import logout from "./src/routes/logout.js"

const app = express();

app.use(
    cors({
        origin:["http://localhost:5173", "http://localhost:5174"],
        credentials:true
    })
);
app.use(cookieParser());
app.use(express.json());
app.use("/api/register", userRegister);
app.use("/api/login", loginUser);
app.use("/api/wompi", wompi);
app.use("/api/user", userController);
app.use("/api/compra", compra);
app.use("/api/logout", logout)

export default app;