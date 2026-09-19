import { useState, useEffect } from 'react'
import noteService from './services/notes.js'

import {
  Routes, Route, Link,
  useMatch
} from 'react-router-dom'

import { Container, AppBar, Toolbar, Button } from '@mui/material'

import styled from 'styled-components'
const Page = styled.div`
  padding: 1em;
  background: papayawhip;
`

const Navigation = styled.div`
  background: BurlyWood;
  padding: 1em;
`

const Footer = styled.div`
  background: Chocolate;
  padding: 1em;
  margin-top: 1em;
`
import NoteForm from './components/NoteForm.jsx'
import NoteList from './components/NoteList.jsx'
import Home from './components/Home.jsx'
import Note from './components/Note.jsx'
import Notification from './components/Notification.jsx'

const App = () => {
  const [notes, setNotes] = useState([])
  const [notification, setNotification] = useState(null)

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
    noteService
      .create(noteObject)
      .then(returnedNote => {
        setNotes(notes.concat(returnedNote))
        setNotification({ text: `Note '${returnedNote}' added!`, type: 'success' })
        setTimeout(() => {
          setNotification(null)
        }, 5000)
      })
  }

  const deleteNote = id => {
    noteService.remove(id).then(() => {
      setNotes(notes.filter(n => n.id !== id))
    })
  }


  const match = useMatch('/notes/:id')
  const note = match
    ? notes.find(note => note.id === match.params.id)
    : null

  const style = {
    '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
  }

  return (
    <Page>
        <Navigation>
          <Button color="inherit" component={Link} to="/" sx={style}>home</Button>
          <Button color="inherit" component={Link} to="/notes" sx={style}>notes</Button>
          <Button color="inherit" component={Link} to="/create" sx={style}>new note</Button>
        </Navigation>

      <Notification notification={notification} />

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
    </Page>


  )
}

export default App
