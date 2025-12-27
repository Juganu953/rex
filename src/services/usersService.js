"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUsers = getUsers;
exports.createUser = createUser;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
// src/services/usersService.ts
const firestore_1 = require("@google-cloud/firestore");
// Uses Cloud Shell's default credentials tied to your active project
const firestore = new firestore_1.Firestore();
const users = firestore.collection("users");
async function getUsers() {
    const snap = await users.get();
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
async function createUser(data) {
    if (!data || typeof data !== "object")
        throw new Error("Invalid user payload");
    const doc = await users.add(data);
    return { id: doc.id, ...data };
}
async function updateUser(id, data) {
    if (!id)
        throw new Error("Missing id");
    await users.doc(id).set(data, { merge: true });
    return { id, ...data };
}
async function deleteUser(id) {
    if (!id)
        throw new Error("Missing id");
    await users.doc(id).delete();
    return { id };
}
