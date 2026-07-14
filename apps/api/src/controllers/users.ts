import { Request, Response, NextFunction } from "express";
import { userService } from "../services/users";

export async function getUsers(_req: Request, res: Response, next: NextFunction) {
  try {
    const users = await userService.findAll();
    res.json({ data: users, message: "Users fetched", success: true });
  } catch (err) { next(err); }
}

export async function getUserById(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await userService.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found", success: false });
    res.json({ data: user, message: "User fetched", success: true });
  } catch (err) { next(err); }
}

export async function createUser(req: Request, res: Response, next: NextFunction) {
  try {
    const user = await userService.create(req.body);
    res.status(201).json({ data: user, message: "User created", success: true });
  } catch (err) { next(err); }
}
