import type { Application, Request, Response } from "express";
import express from "express";
import cors from "cors";

const app: Application = express();

// middleware
app.use(cors());
app.use(express.json());

// check
app.get("/", (_req: Request, res: Response) => {
  res.json({ success: true, message: "DevPulse api is running." });
});

export default app;
