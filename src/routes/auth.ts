// src/routes/auth.ts
import express = require("express");
import * as authService from "../services/authService";

const router = express.Router();

router.post("/register", async (req, res, next) => {
  try {
    const user = await authService.registerUser(req.body);
    res.json({ message: "User registered", user });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const user = await authService.loginUser(req.body);
    res.json({ message: "Login successful", user });
  } catch (err) {
    next(err);
  }
});

export = router;
