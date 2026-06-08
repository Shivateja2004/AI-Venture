import { User } from "../models/User.js";
import { isDbAvailable } from "./state.js";
import { id, memory, nowIso } from "./memoryStore.js";

export async function findUserByEmail(email) {
  if (isDbAvailable()) return User.findOne({ email: email.toLowerCase() });
  return memory.users.find((user) => user.email === email.toLowerCase()) || null;
}

export async function createUser(payload) {
  if (isDbAvailable()) return User.create(payload);
  const user = { _id: id(), ...payload, createdAt: nowIso(), updatedAt: nowIso() };
  memory.users.push(user);
  return user;
}
