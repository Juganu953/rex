"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SECRET = process.env.JWT_SECRET || "secretsource@2025";
// Fake in‑memory store for demo; replace with DB
const users = [];
const registerUser = async (data) => {
    const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
    const newUser = { username: data.username, password: hashedPassword };
    users.push(newUser);
    return newUser;
};
exports.registerUser = registerUser;
const loginUser = async (data) => {
    const user = users.find(u => u.username === data.username);
    if (!user)
        throw new Error("User not found");
    const match = await bcrypt_1.default.compare(data.password, user.password);
    if (!match)
        throw new Error("Invalid credentials");
    const token = jsonwebtoken_1.default.sign({ username: user.username }, SECRET, { expiresIn: "1h" });
    return { user, token };
};
exports.loginUser = loginUser;
