// src/services/usersService.ts
import { Firestore } from "@google-cloud/firestore";

// Uses Cloud Shell's default credentials tied to your active project
const firestore = new Firestore();
const users = firestore.collection("users");

export async function getUsers() {
  const snap = await users.get();
  return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function createUser(data: any) {
  if (!data || typeof data !== "object") throw new Error("Invalid user payload");
  const doc = await users.add(data);
  return { id: doc.id, ...data };
}

export async function updateUser(id: string, data: any) {
  if (!id) throw new Error("Missing id");
  await users.doc(id).set(data, { merge: true });
  return { id, ...data };
}

export async function deleteUser(id: string) {
  if (!id) throw new Error("Missing id");
  await users.doc(id).delete();
  return { id };
}
