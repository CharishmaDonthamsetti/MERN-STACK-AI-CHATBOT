import { Request, Response, NextFunction } from "express";
import jwt ,{  JwtPayload } from "jsonwebtoken";
import { COOKIE_NAME } from "./constants.js";
import dotenv from "dotenv";

dotenv.config();


// Fix: Ensure JWT_SECRET is treated as a string
const JWT_SECRET = process.env.JWT_SECRET;
console.log("JWT_SECRET:", JWT_SECRET);

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in environment variables");
}

export const createToken = (id: string, email: string, expiresIn: string) => {
  const payload = { id, email };

  const token = jwt.sign(payload, JWT_SECRET, {
    expiresIn: "3h",
  }); 

  return token;
};

export const verifyToken = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.signedCookies?.[`${COOKIE_NAME}`];

  if (!token || token.trim() === "") {
    return res.status(401).json({ message: "Token Not Received" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

    console.log("Token verification successful");

    res.locals.jwtData = decoded; // Attach to response for access in next middleware
    return next();
  } catch (err: any) {
    return res.status(401).json({ message: "Token Expired or Invalid", error: err.message });
  }
};