// src/routes/products.ts
import express = require("express");
import { Firestore } from "@google-cloud/firestore";
import { authorizeRole } from "../middleware/authMiddleware";

const router = express.Router();
const firestore = new Firestore();
const products = firestore.collection("products");

// Read products: any logged-in user
router.get("/", async (_req, res, next) => {
  try {
    const snapshot = await products.get();
    const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(list);
  } catch (err) {
    next(err);
  }
});

// Create product: admin only
router.post("/", authorizeRole("admin"), async (req, res, next) => {
  try {
    const body = req.body;
    if (!body?.name || typeof body.price !== "number") {
      return res.status(400).json({ error: "Invalid product payload" });
    }
    const doc = await products.add({ name: body.name, price: body.price });
    res.json({ message: "Product created", product: { id: doc.id, name: body.name, price: body.price } });
  } catch (err) {
    next(err);
  }
});

// Update product: admin only
router.put("/:id", authorizeRole("admin"), async (req, res, next) => {
  try {
    const { id } = req.params;
    await products.doc(id).set(req.body, { merge: true });
    res.json({ message: "Product updated" });
  } catch (err) {
    next(err);
  }
});

// Delete product: admin only
router.delete("/:id", authorizeRole("admin"), async (req, res, next) => {
  try {
    const { id } = req.params;
    await products.doc(id).delete();
    res.json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
});

export = router;
