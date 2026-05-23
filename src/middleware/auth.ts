import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { AuthRequest, JwtPayload } from "../libs/types";
import { MemberType } from "../libs/enums/member.enum";

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ success: false, message: "Token mavjud emas" });
    return;
  }
  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as JwtPayload;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Token yaroqsiz" });
  }
};

export const authorize =
  (...roles: MemberType[]) =>
  (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.memberType)) {
      res.status(403).json({ success: false, message: "Ruxsat yo'q" });
      return;
    }
    next();
  };
