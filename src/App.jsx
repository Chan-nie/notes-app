import { useEffect, useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
import './App.css'

const STORAGE_KEY = 'notes-app-notes'

function loadNotes() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function App() {
  const [notes, setNotes] = useState(loadNotes)
  const [editingNote, setEditingNote] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const handleAddNote = (note) => {
    setNotes((prev) => [note, ...prev])
  }

  const handleUpdateNote = (updatedNote) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === updatedNote.id ? updatedNote : note)),
    )
    setEditingNote(null)
  }

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
    if (editingNote?.id === id) {
      setEditingNote(null)
    }
  }

  const handleEditNote = (note) => {
    setEditingNote(note)
  }

  const handleCancelEdit = () => {
    setEditingNote(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Notes</h1>
        <p className="app-subtitle">Create, edit, and organize your notes</p>
      </header>

      <main className="app-main">
        <NoteForm
          editingNote={editingNote}
          onAdd={handleAddNote}
          onUpdate={handleUpdateNote}
          onCancel={handleCancelEdit}
        />
        <NoteList
          notes={notes}
          onEdit={handleEditNote}
          onDelete={handleDeleteNote}
        />
      </main>
    </div>
  )
}

export default App
