import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import authRoutes from "./modules/auth/auth.routes";
import { errorHandler } from "./middlewares/error.middleware";
import awsRoutes from "./modules/aws/aws.routes";
const app = express();

app.use(cors());
app.use(helmet());
app.use(compression());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/aws", awsRoutes);
app.use(morgan("dev"));
app.use("/api/v1/auth", authRoutes);
app.get("/health", (_, res) => {
  res.status(200).json({
    success: true,
    message: "CloudPilot Backend Running 🚀",
  });
});

app.use(errorHandler);
export default app;