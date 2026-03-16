import express from "express";
import fundsRouter from "@/routes/funds.js";
import investorsRouter from "@/routes/investors.js";
import investmentsRouter from "@/routes/investments.js";
import { notFound, errorHandler } from "@/middleware/error.js";
import { loggerMiddleware } from "@/middleware/logger.js";

const app = express();

app.use(loggerMiddleware);
app.use(express.json());

app.get("/health", (_, res) => res.json({ status: "ok", db: "PGlite" }));

app.use("/funds", fundsRouter);
app.use("/investors", investorsRouter);
app.use("/funds", investmentsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
