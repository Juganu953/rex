import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "secretsource@2025";

interface User {
  username: string;
  password: string;
}

// Fake in‑memory store for demo; replace with DB
const users: User[] = [];

export const registerUser = async (data: { username: string; password: string }) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  const newUser: User = { username: data.username, password: hashedPassword };
  users.push(newUser);
  return newUser;
};

export const loginUser = async (data: { username: string; password: string }) => {
  const user = users.find(u => u.username === data.username);
  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(data.password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign({ username: user.username }, SECRET, { expiresIn: "1h" });
  return { user, token };
};
