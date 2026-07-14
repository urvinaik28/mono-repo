import { Router } from "express";
import { getUsers, getUserById, createUser } from "../controllers/users";

export const userRoutes = Router();
userRoutes.get("/", getUsers);
userRoutes.get("/:id", getUserById);
userRoutes.post("/", createUser);
