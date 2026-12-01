import { revalidatePath } from "next/cache"
import { db } from "@/db"
import { notes } from "@/db/schema"

export interface Note {
  id: number
  content: string
  important: boolean
}

export const getNotes = async (): Promise<Note[]> => {
  "use cache"
  return await db.select().from(notes)
}

export const addNote = async (
  content: string,
  important: boolean
): Promise<void> => {
  await db.insert(notes).values({ content, important })
  revalidatePath("/notes")
}