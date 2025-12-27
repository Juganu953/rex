"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProducts = getProducts;
exports.createProduct = createProduct;
exports.updateProduct = updateProduct;
exports.deleteProduct = deleteProduct;
// src/services/productsService.ts
const firestore_1 = require("@google-cloud/firestore");
const firestore = new firestore_1.Firestore();
const products = firestore.collection("products");
async function getProducts() {
    const snap = await products.get();
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
async function createProduct(data) {
    if (!data || typeof data !== "object")
        throw new Error("Invalid product payload");
    const doc = await products.add(data);
    return { id: doc.id, ...data };
}
async function updateProduct(id, data) {
    if (!id)
        throw new Error("Missing id");
    await products.doc(id).set(data, { merge: true });
    return { id, ...data };
}
async function deleteProduct(id) {
    if (!id)
        throw new Error("Missing id");
    await products.doc(id).delete();
    return { id };
}
