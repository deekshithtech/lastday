// src/app.ts
import express from "express";
import emproutes from '../src/routes/allusersroute'
import { errorHandler } from "./middlewares/error.middleware";

const app = express();

app.use(express.json());

app.use("/api/employees", emproutes);
app.use(errorHandler);

export default app; // export the app only
