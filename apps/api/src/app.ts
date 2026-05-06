import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found-handler.js";
import { progressRouter } from "./modules/progress/progress.routes.js";
import { storiesRouter } from "./modules/stories/stories.routes.js";

export const app = express();

app.use(
  cors({
    origin: env.WEB_ORIGIN
  })
);
app.use(express.json());

app.get("/health", (_request, response) => {
  response.status(200).json({ status: "ok" });
});

app.use("/stories", storiesRouter);
app.use("/progress", progressRouter);

app.use(notFoundHandler);
app.use(errorHandler);
