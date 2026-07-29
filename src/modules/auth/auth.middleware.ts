import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";


export interface AuthRequest extends Request {
  user?: {
    id: number;
    role: "ADMIN" | "STAFF";
  };
}


export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {

  try {

    const authHeader = req.headers.authorization;


    if (!authHeader) {
      res.status(401).json({
        success: false,
        message: "Authorization token missing",
      });
      return;
    }


    const token = authHeader.split(" ")[1];


    if (!token) {
      res.status(401).json({
        success: false,
        message: "Invalid token format",
      });
      return;
    }


    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as {
      id: number;
      role: "ADMIN" | "STAFF";
    };


    req.user = {
      id: decoded.id,
      role: decoded.role,
    };


    next();


  } catch (error) {

    console.error("AUTH ERROR:", error);

    res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });

  }

};