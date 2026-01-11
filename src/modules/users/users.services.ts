import { User } from "./users.types";
import { hashPassword, verifyPassword } from "../../lib/password";
import { UsersRepository } from "./users.repository";

const usersRepository = new UsersRepository();

export async function createUser(userData: Omit<User, "id" | "createdAt" | "isActive">) {
  const passwordHash = await hashPassword(userData.password);
  const newUser = {
    ...userData,
    password: passwordHash,
    createdAt: new Date(),
    isActive: true,
  };
  const [createdUser] = await usersRepository.create(newUser);
  return createdUser;
}

export async function getUserById(userId: string) {
  return await usersRepository.findById(userId);
}

export async function authenticateUser(username: string, password: string) {
  const user = await usersRepository.findByUsername(username);

  if (user && await verifyPassword(password, user.password)) {
    return user;
  }
  return null;
}

export async function deactivateUser(userId: string) {
  const [updatedUser] = await usersRepository.deactivate(userId);
  return updatedUser;
}

export async function getAllActiveUsers() {
  return await usersRepository.findAllActive();
}

export async function updateUserEmail(userId: string, newEmail: string) {
  const [updatedUser] = await usersRepository.update(userId, { email: newEmail });
  return updatedUser;
}

export async function deleteUser(userId: string) {
  await usersRepository.delete(userId);
}