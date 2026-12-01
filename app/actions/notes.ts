"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { auth } from "@/auth"
import { addNote } from "../services/notes"

export interface CreateNoteState {
  error: string
  success?: boolean
  values?: {
    content?: string
    important?: boolean
  }
}

export const createNote = async (
  _prevState: CreateNoteState,
  formData: FormData
): Promise<CreateNoteState> => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }

  const content = (formData.get("content") as string) ?? ""
  const important = formData.get("important") === "on"

  if (!content || content.length < 10) {
    return {
      error: "Note content must be at least 10 characters long",
      success: false,
      values: { content, important },
    }
  }

  await addNote(content, important)

  revalidatePath("/notes")
  return {
    error: "",
    success: true,
  }
}
