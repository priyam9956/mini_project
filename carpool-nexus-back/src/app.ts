import express from "express";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env";
import { authRouter } from "./routes/auth";
import { ridesRouter } from "./routes/rides";
import { bookingsRouter } from "./routes/bookings";

export const createApp = () => {
  const app = express();

  app.use(morgan("dev"));
  app.use(
    cors({
      origin: ["http://localhost:8080", "http://127.0.0.1:8080"],
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    })
  );
  app.options("*", cors());
  app.use(express.json());
  app.use(cookieParser());

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/auth", authRouter);
  app.use("/rides", ridesRouter);
  app.use("/bookings", bookingsRouter);

  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  });

  return app;
};
