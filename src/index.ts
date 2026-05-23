import "dotenv/config";
import http from "http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { connectDB } from "./config/database";
import { initSocket } from "./config/socket";
import { errorHandler, notFound } from "./middleware/error";
import routes from "./routes";

const app = express();
const httpServer = http.createServer(app);

initSocket(httpServer);

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "*", credentials: true }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json());
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.get("/health", (_req, res) =>
  res.json({ success: true, message: "🚀 Server ishlayapti" }),
);
app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  httpServer.listen(PORT, () => {
    console.log(`\n🚀 http://localhost:${PORT}`);
    console.log(`🔌 Socket.io tayyor\n`);
  });
});
