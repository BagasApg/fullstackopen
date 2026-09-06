import { useState, useEffect } from 'react'
import noteService from './services/notes.js'

import {
  Routes, Route, Link,
  useMatch
} from 'react-router-dom'


import NoteForm from './components/NoteForm.jsx'
import NoteList from './components/NoteList.jsx'
import Home from './components/Home.jsx'
import Footer from './components/Footer.jsx'
import Note from './components/Note.jsx'

const App = () => {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    console.log('effect')
    noteService
      .getAll()
      .then(initialNotes => {
        setNotes(initialNotes)
        console.log(initialNotes)
      })

  }, [])

  const toggleImportanceOf = (id) => () => {
    const note = notes.find(n => n.id === id)
    const changedNote = { ...note, important: !note.important }
    console.log(changedNote)

    noteService
      .update(id, changedNote)
      .then(returnedNote => {
        setNotes(notes.map(note => note.id === id ? returnedNote : note))
      })
      .catch(() => {
        setErrorMessage(`Note ${note.content} was already removed from server`)
        setTimeout(() => {
          setErrorMessage(null)
        }, 5000)
        setNotes(notes.filter(n => n.id !== id))
      })
  }

  const addNote = (noteObject) => {

    noteFormRef.current.toggleVisibility()

    noteService
      .create(noteObject)
      .then(returnedNote => {
        setNotes(notes.concat(returnedNote))
      })
  }

  const deleteNote = id => {
    noteService.remove(id).then(() => {
      setNotes(notes.filter(n => n.id !== id))
    })
  }

  const padding = {
    padding: 4,
  }

  const match = useMatch('/notes/:id')
  const note = match
    ? notes.find(note => note.id === match.params.id)
    : null

  return (
    <div>
      <div>
        <Link style={padding} to='/'>Home</Link>
        <Link style={padding} to='/notes'>Notes</Link>
        <Link style={padding} to='/create'>Create</Link>
      </div>

      <Routes>
        <Route path='/notes/:id' element={
          <Note note={note} toggleImportance={toggleImportanceOf} deleteNote={deleteNote} />
        } />
        <Route path='/notes' element={
          <NoteList notes={notes} />
        } />
        <Route path='/create' element={
          <NoteForm createNote={addNote} />
        } />
        <Route path='/' element={
          <Home />
        } />
      </Routes>
      <Footer />
    </div>


  )
}

export default App
