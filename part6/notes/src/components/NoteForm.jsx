import { useNoteActions } from '../store'
import noteService from '../services/notes'

const generateId = () => Number((Math.random() * 1000000).toFixed(0))

const NoteForm = () => {
  const { add } = useNoteActions()

  const addNote = async (e) => {
    e.preventDefault()
    const content = e.target.note.value
    // const newNote = await noteService.createNew(content)
    // console.log(newNote)
    add(content)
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
