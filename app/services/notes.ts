import { revalidatePath } from "next/cache"
import { sql } from "drizzle-orm"
import { db } from "@/db"
import { notes, users } from "@/db/schema"

export interface Note {
  id: number
  content: string
  important: boolean
  userId?: number
}

export const getNotes = async (): Promise<Note[]> => {
  "use cache"
  return await db.select().from(notes)
}

export const addNote = async (
  content: string,
  important: boolean
): Promise<void> => {
  const user = await db.query.users.findFirst({
    orderBy: sql`RANDOM()`,
  })

  if (!user) {
    throw new Error("No users found in database")
  }

  await db.insert(notes).values({ content, important, userId: user.id })
  revalidatePath("/notes")
}
