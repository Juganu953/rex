"use strict";
// src/routes/users.ts
const express = require("express");
const firestore_1 = require("@google-cloud/firestore");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express.Router();
const firestore = new firestore_1.Firestore();
const users = firestore.collection("users");
// List all users: admin only
router.get("/", (0, authMiddleware_1.authorizeRole)("admin"), async (_req, res, next) => {
    try {
        const snapshot = await users.get();
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(list);
    }
    catch (err) {
        next(err);
    }
});
// View own profile: any logged-in user
router.get("/me", async (req, res, next) => {
    try {
        const userId = req.user?.id;
        if (!userId)
            return res.status(401).json({ error: "Unauthorized" });
        const doc = await users.doc(userId).get();
        if (!doc.exists)
            return res.status(404).json({ error: "User not found" });
        res.json({ id: doc.id, ...doc.data() });
    }
    catch (err) {
        next(err);
    }
});
// Delete user: admin only
router.delete("/:id", (0, authMiddleware_1.authorizeRole)("admin"), async (req, res, next) => {
    try {
        await users.doc(req.params.id).delete();
        res.json({ message: "User deleted" });
    }
    catch (err) {
        next(err);
    }
});
module.exports = router;
