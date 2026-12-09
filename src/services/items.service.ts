import { desc, eq } from "drizzle-orm";
import { db } from "../db/index.ts";
import { items, type Item } from "../db/schema.ts";

export interface CreateItemInput {
  name: string;
  description?: string | null;
}

export interface UpdateItemInput {
  name?: string;
  description?: string | null;
}

export async function listItems(): Promise<Item[]> {
  return db.select().from(items).orderBy(desc(items.id));
}

export async function getItemById(id: number): Promise<Item | null> {
  const [item] = await db.select().from(items).where(eq(items.id, id)).limit(1);
  return item ?? null;
}

export async function createItem(input: CreateItemInput): Promise<Item> {
  const [result] = await db.insert(items).values({
    name: input.name,
    description: input.description ?? null,
  });

  const created = await getItemById(result.insertId);
  if (!created) {
    throw new Error("Failed to retrieve newly created item.");
  }
  return created;
}

export async function updateItem(id: number, input: UpdateItemInput): Promise<Item | null> {
  const existing = await getItemById(id);
  if (!existing) {
    return null;
  }

  await db
    .update(items)
    .set({
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
    })
    .where(eq(items.id, id));

  return getItemById(id);
}

export async function deleteItem(id: number): Promise<boolean> {
  const [result] = await db.delete(items).where(eq(items.id, id));
  return result.affectedRows > 0;
}
