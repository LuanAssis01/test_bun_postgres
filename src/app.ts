import { Elysia } from "elysia";
import { usersRoutes } from "@/modules/users/users.routes";

export const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .use(usersRoutes);
