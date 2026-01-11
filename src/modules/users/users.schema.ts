import {
  uuid,
  pgTable,
  serial,
  text,
  timestamp,
  boolean,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    username: text("username").notNull().unique(),
    email: text("email").notNull().unique(),
    age: serial("age").notNull(),
    phone: text("phone"),
    password: text("password").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    isActive: boolean("is_active").notNull().default(true),
});


