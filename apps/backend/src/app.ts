import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Backend is running",
    timestamp: new Date().toISOString(),
  });
});

export default app;
