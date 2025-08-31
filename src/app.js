import express from "express";
import cors from "cors"
import { router } from "./routes/user.routes.js";
import cookieParser from 'cookie-parser';
const app = express();

app.use(cors({
    origin:process.env.CORS_ORIGIN ,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials:true
}))

// ✅ Middlewares
app.use(express.json()); // <-- this parses JSON body
app.use(express.urlencoded({ extended: true })); // for form-data
app.use(express.static("public"))
app.use(cookieParser())
// ✅ Routes
app.use("/api/users", router);

export { app };
