import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number,
  ) {
    super(message);
    this.statusCode = statusCode;
  }
}

export const errorHandler = (
  err: AppError | Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, message: err.message });
    return;
  }
  if (err.name === "ValidationError") {
    res.status(400).json({ success: false, message: err.message });
    return;
  }
  if ((err as NodeJS.ErrnoException).code === "11000") {
    res
      .status(409)
      .json({ success: false, message: "Bu ma'lumot allaqachon mavjud" });
    return;
  }
  console.error("❌ Server xatosi:", err);
  res.status(500).json({ success: false, message: "Ichki server xatosi" });
};

export const notFound = (_req: Request, res: Response): void => {
  res.status(404).json({ success: false, message: "Yo'l topilmadi" });
};
