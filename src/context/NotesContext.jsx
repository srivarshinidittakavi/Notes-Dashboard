import { createContext, useState, useEffect, useMemo } from "react"

export const NotesContext = createContext()

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([])
  const [selectedNote, setSelectedNote] = useState(null)

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"))
    if (savedNotes) {
      setNotes(savedNotes)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes))
  }, [notes])

  const totalNotes = useMemo(() => {
    return notes.length
  }, [notes])

  return (
    <NotesContext.Provider
      value={{ notes, setNotes, selectedNote, setSelectedNote, totalNotes }}
    >
      {children}
    </NotesContext.Provider>
  )
}