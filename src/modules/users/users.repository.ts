import { db } from "@/db/index";
import { usersTable } from "./users.schema";
import { eq } from "drizzle-orm";
import { User } from "./users.types";

export class UsersRepository {
    create(data: typeof usersTable.$inferInsert) {
        return db.insert(usersTable).values(data).returning();
    }

    async findById(userId: string) {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.id, userId));
        return user;
    }

    async findByUsername(username: string) {
        const [user] = await db
            .select()
            .from(usersTable)
            .where(eq(usersTable.username, username));
        return user;
    }

    findAllActive() {
        return db
            .select()
            .from(usersTable)
            .where(eq(usersTable.isActive, true));
    }

    update(userId: string, data: Partial<User>) {
        return db
            .update(usersTable)
            .set(data)
            .where(eq(usersTable.id, userId))
            .returning();
    }

    deactivate(userId: string) {
        return db
            .update(usersTable)
            .set({ isActive: false })
            .where(eq(usersTable.id, userId))
            .returning();
    }

    delete(userId: string) {
        return db
            .delete(usersTable)
            .where(eq(usersTable.id, userId));
    }
}