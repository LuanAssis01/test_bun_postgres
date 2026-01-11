import { Elysia } from "elysia";
import * as usersService from "./users.services";
import { UserSchema } from "./users.types";
import { z } from "zod";

// Schemas derivados para validação
const CreateUserSchema = UserSchema.omit({ id: true, createdAt: true, isActive: true });
const AuthUserSchema = z.object({
  username: z.string(),
  password: z.string(),
});
const UpdateEmailSchema = z.object({
  email: z.string().email(),
});

export const usersController = new Elysia({ prefix: "/users" })
  // Criar novo usuário
  .post(
    "/",
    async ({ body, set }) => {
      try {
        const user = await usersService.createUser(body);
        set.status = 201;
        return { success: true, data: user };
      } catch (error: any) {
        set.status = 400;
        return { success: false, error: error.message };
      }
    },
    {
      body: CreateUserSchema,
    }
  )

  // Buscar usuário por ID
  .get("/:id", async ({ params: { id }, set }) => {
    try {
      const user = await usersService.getUserById(id);
      if (!user) {
        set.status = 404;
        return { success: false, error: "Usuário não encontrado" };
      }
      return { success: true, data: user };
    } catch (error: any) {
      set.status = 400;
      return { success: false, error: error.message };
    }
  })

  // Listar todos os usuários ativos
  .get("/", async ({ set }) => {
    try {
      const users = await usersService.getAllActiveUsers();
      return { success: true, data: users };
    } catch (error: any) {
      set.status = 400;
      return { success: false, error: error.message };
    }
  })

  // Autenticar usuário
  .post(
    "/auth",
    async ({ body, set }) => {
      try {
        const user = await usersService.authenticateUser(
          body.username,
          body.password
        );
        if (!user) {
          set.status = 401;
          return { success: false, error: "Credenciais inválidas" };
        }
        return { success: true, data: user };
      } catch (error: any) {
        set.status = 400;
        return { success: false, error: error.message };
      }
    },
    {
      body: AuthUserSchema,
    }
  )

  // Atualizar email do usuário
  .patch(
    "/:id/email",
    async ({ params: { id }, body, set }) => {
      try {
        const user = await usersService.updateUserEmail(id, body.email);
        if (!user) {
          set.status = 404;
          return { success: false, error: "Usuário não encontrado" };
        }
        return { success: true, data: user };
      } catch (error: any) {
        set.status = 400;
        return { success: false, error: error.message };
      }
    },
    {
      body: UpdateEmailSchema,
    }
  )

  // Desativar usuário
  .patch("/:id/deactivate", async ({ params: { id }, set }) => {
    try {
      const user = await usersService.deactivateUser(id);
      if (!user) {
        set.status = 404;
        return { success: false, error: "Usuário não encontrado" };
      }
      return { success: true, data: user };
    } catch (error: any) {
      set.status = 400;
      return { success: false, error: error.message };
    }
  })

  // Deletar usuário
  .delete("/:id", async ({ params: { id }, set }) => {
    try {
      await usersService.deleteUser(id);
      set.status = 204;
      return;
    } catch (error: any) {
      set.status = 400;
      return { success: false, error: error.message };
    }
  });
 