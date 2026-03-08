import { useState, useContext, useRef, useEffect } from "react"
import { NotesContext } from "../context/NotesContext"

const AddNote = () => {
  const [noteInput, setNoteInput] = useState("")
  const { notes, setNotes } = useContext(NotesContext)
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  const addNote = () => {
    if (noteInput.trim() === "") return
    setNotes([...notes, noteInput])
    setNoteInput("")
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={noteInput}
        onChange={(e) => setNoteInput(e.target.value)}
        placeholder="Enter note"
      />
      <button onClick={addNote}>Add Note</button>
    </div>
  )
}

export default AddNote