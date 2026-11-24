export interface Note {
  id: number
  content: string
  important: boolean
}

const notes: Note[] = [
  { id: 1, content: "next.js utilizes React Server Components", important: true },
  { id: 2, content: "next.js is built on top of React", important: true },
  {
    id: 3,
    content: "next.js supports both static and dynamic rendering",
    important: false,
  },
]

let nextId = 4

export const getNotes = (): Note[] => {
  return notes
}

export const addNote = (content: string, important: boolean): void => {
  notes.push({ id: nextId++, content, important })
}