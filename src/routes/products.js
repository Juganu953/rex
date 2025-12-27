"use strict";
// src/routes/products.ts
const express = require("express");
const firestore_1 = require("@google-cloud/firestore");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express.Router();
const firestore = new firestore_1.Firestore();
const products = firestore.collection("products");
// Read products: any logged-in user
router.get("/", async (_req, res, next) => {
    try {
        const snapshot = await products.get();
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(list);
    }
    catch (err) {
        next(err);
    }
});
// Create product: admin only
router.post("/", (0, authMiddleware_1.authorizeRole)("admin"), async (req, res, next) => {
    try {
        const body = req.body;
        if (!body?.name || typeof body.price !== "number") {
            return res.status(400).json({ error: "Invalid product payload" });
        }
        const doc = await products.add({ name: body.name, price: body.price });
        res.json({ message: "Product created", product: { id: doc.id, name: body.name, price: body.price } });
    }
    catch (err) {
        next(err);
    }
});
// Update product: admin only
router.put("/:id", (0, authMiddleware_1.authorizeRole)("admin"), async (req, res, next) => {
    try {
        const { id } = req.params;
        await products.doc(id).set(req.body, { merge: true });
        res.json({ message: "Product updated" });
    }
    catch (err) {
        next(err);
    }
});
// Delete product: admin only
router.delete("/:id", (0, authMiddleware_1.authorizeRole)("admin"), async (req, res, next) => {
    try {
        const { id } = req.params;
        await products.doc(id).delete();
        res.json({ message: "Product deleted" });
    }
    catch (err) {
        next(err);
    }
});
module.exports = router;
