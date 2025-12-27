import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response, NextFunction } from "express";
import usersRouter from "./routes/users";
import productsRouter from "./routes/products";
import authRouter from "./routes/auth";
import jwt, { VerifyErrors } from "jsonwebtoken";

const app = express();
app.use(express.json());

// Middleware to verify JWT
function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Token missing" });
  }

  const secret = process.env.JWT_SECRET || "secretsource@2025"; // fallback if env not set
  jwt.verify(token, secret, (err: VerifyErrors | null, user: any) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }
    (req as any).user = user;
    next();
  });
}

// Example route usage
app.use("/users", authenticateToken, usersRouter);
app.use("/products", authenticateToken, productsRouter);
app.use("/auth", authRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
