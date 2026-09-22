import { useNoteActions } from '../store'

const generateId = () => Number((Math.random() * 1000000).toFixed(0))

const NoteForm = () => {
  const { add } = useNoteActions()

  const addNote = (e) => {
    e.preventDefault()
    const content = e.target.note.value
    const newNote = { id: generateId(), content, important: false }
    console.log(newNote)
    add(newNote)
    e.target.reset()
  }
  return (

    <form onSubmit={addNote}>
      <input type="text" name="note" />
      <button type="submit">Add</button>
    </form>
  )
}

export default NoteForm
