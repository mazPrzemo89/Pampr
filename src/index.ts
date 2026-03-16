import "dotenv/config";
import { config } from "@/config/index.js";
import app from "@/app.js";
import logger from "./logger.js";

const PORT = config.PORT;
app.listen(PORT, () => {
  logger.info(`Titanbay API running on http://localhost:${PORT}`);
});
