import express from "express";
import cors from "cors";
import adminRouter from "@/routes/admin.js";
import staffRouter from "@/routes/staff.js";
import userRouter from "@/routes/user.js";
import { notFound, errorHandler } from "@/middleware/error.js";
import { loggerMiddleware } from "@/middleware/logger.js";

const app = express();

app.use(cors());
app.use(loggerMiddleware);
app.use(express.json());

app.get("/health", (_, res) => res.json({ status: "ok", db: "PGlite" }));

app.use("/admin", adminRouter);
app.use("/user", userRouter);
app.use("/staff", staffRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
