import { useEffect, useMemo, useState } from 'react'
import NoteItem from './NoteItem'

function NoteList({ notes, onEdit, onDelete }) {
  const [selectedTag, setSelectedTag] = useState('')

  const tags = useMemo(() => {
    const unique = new Map()
    notes.forEach((note) => {
      const trimmed = note.tag.trim()
      if (trimmed) unique.set(trimmed.toLowerCase(), trimmed)
    })
    return [...unique.values()].sort((a, b) => a.localeCompare(b))
  }, [notes])
  
  const filteredNotes = useMemo(() => {
    if (!selectedTag) return notes
    return notes.filter(
      (note) => note.tag.trim().toLowerCase() === selectedTag.toLowerCase(),
    )
  }, [notes, selectedTag])

  useEffect(() => {
    if (selectedTag && !tags.includes(selectedTag)) {
      setSelectedTag('')
    }
  }, [tags, selectedTag])

  if (notes.length === 0) {
    return (
      <div className="note-list note-list--empty">
        <p>No notes yet. Create your first note above.</p>
      </div>
    )
  }

  return (
    <div className="note-list">
      <div className="note-list-header">
        <h2>
          {selectedTag ? `${selectedTag} Notes` : 'All Notes'} ({filteredNotes.length})
        </h2>
        {tags.length > 0 && (
          <div className="tag-filter">
            <label htmlFor="tag-filter">Filter by tag</label>
            <select
              id="tag-filter"
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
            >
              <option value="">All tags</option>
              {tags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {filteredNotes.length === 0 ? (
        <div className="note-list note-list--empty">
          <p>No notes match this tag.</p>
        </div>
      ) : (
        <ul className="note-list-items">
          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default NoteList
