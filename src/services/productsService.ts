// src/services/productsService.ts
import { Firestore } from "@google-cloud/firestore";

const firestore = new Firestore();
const products = firestore.collection("products");

export async function getProducts() {
  const snap = await products.get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function createProduct(data: any) {
  if (!data || typeof data !== "object") throw new Error("Invalid product payload");
  const doc = await products.add(data);
  return { id: doc.id, ...data };
}

export async function updateProduct(id: string, data: any) {
  if (!id) throw new Error("Missing id");
  await products.doc(id).set(data, { merge: true });
  return { id, ...data };
}

export async function deleteProduct(id: string) {
  if (!id) throw new Error("Missing id");
  await products.doc(id).delete();
  return { id };
}
