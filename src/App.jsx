import AddNote from "./components/AddNote"
import NotesList from "./components/NotesList"
import { useContext } from "react"
import { NotesContext } from "./context/NotesContext"

function App() {
  const { totalNotes } = useContext(NotesContext)

  return (
    <div>
      <h1>Notes Dashboard</h1>
      <h3>Total Notes: {totalNotes}</h3>
      <AddNote />
      <NotesList />
    </div>
  )
}

export default App