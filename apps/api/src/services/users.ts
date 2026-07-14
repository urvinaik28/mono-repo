import type { User } from "@myapp/types";

const users: User[] = [
  { id: "1", name: "Alice", email: "alice@example.com", createdAt: new Date() },
  { id: "2", name: "Bob", email: "bob@example.com", createdAt: new Date() },
];

export const userService = {
  async findAll(): Promise<User[]> { return users; },
  async findById(id: string): Promise<User | undefined> { return users.find((u) => u.id === id); },
  async create(data: Omit<User, "id" | "createdAt">): Promise<User> {
    const user: User = { ...data, id: String(users.length + 1), createdAt: new Date() };
    users.push(user);
    return user;
  },
};
