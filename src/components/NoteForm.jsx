import { useEffect, useState } from 'react'

const emptyForm = { title: '', content: '', tag: '' }

function NoteForm({ editingNote, onAdd, onUpdate, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const isEditing = editingNote !== null

  useEffect(() => {
    if (editingNote) {
      setForm({
        title: editingNote.title,
        content: editingNote.content,
        tag: editingNote.tag,
      })
    } else {
      setForm(emptyForm)
    }
  }, [editingNote])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    if (isEditing) {
      onUpdate({
        ...editingNote,
        title: form.title.trim(),
        content: form.content.trim(),
        tag: form.tag.trim(),
      })
    } else {
      onAdd({
        id: crypto.randomUUID(),
        title: form.title.trim(),
        content: form.content.trim(),
        tag: form.tag.trim(),
        createdAt: new Date().toISOString(),
      })
    }

    setForm(emptyForm)
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? 'Edit Note' : 'New Note'}</h2>

      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          placeholder="Note title"
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your note..."
          rows={4}
        />
      </div>

      <div className="form-field">
        <label htmlFor="tag">Tag</label>
        <input
          id="tag"
          name="tag"
          type="text"
          value={form.tag}
          onChange={handleChange}
          placeholder="e.g. work, personal"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Save Changes' : 'Add Note'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default NoteForm
