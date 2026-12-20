import { cache } from "react";
import { eq } from "drizzle-orm";
import db from "@/db";
import { usersTable } from "@/db/schema";

export type User = typeof usersTable.$inferSelect;

export const getUsers = cache(async (): Promise<User[]> => {
  return db.select().from(usersTable);
});

export const getUserById = cache(async (id: number): Promise<User | null> => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, id))
    .limit(1);

  return user ?? null;
});

export const getUserByEmail = cache(
  async (email: string): Promise<User | null> => {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    return user ?? null;
  },
);
