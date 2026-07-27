function NoteItem({ note, onEdit, onDelete }) {
  const formattedDate = new Date(note.createdAt).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <li className="note-item">
      <div className="note-item-header">
        <h3 className="note-item-title">{note.title}</h3>
        {note.tag && <span className="note-item-tag">{note.tag}</span>}
      </div>

      {note.content && <p className="note-item-content">{note.content}</p>}

      <div className="note-item-footer">
        <time className="note-item-date" dateTime={note.createdAt}>
          {formattedDate}
        </time>
        <div className="note-item-actions">
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => onEdit(note)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  )
}

export default NoteItem
