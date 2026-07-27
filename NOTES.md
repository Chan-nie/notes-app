# # Notes App — AI-Assisted Development Log

## Prompt 1

**Prompt:** Create a Notes CRUD app in React. State: array of notes with {id, title, content, tag, createdAt}. Components: App, NoteForm (add/edit), NoteList, NoteItem. Use functional components and hooks only.

**Result:** Generated App.jsx, NoteForm.jsx, NoteList.jsx, NoteItem.jsx with full CRUD (create, read, update, delete).

**Review:**

- Checked id generation — used `crypto.randomUUID()`, correct choice (avoids collision risk of `Date.now()`)
- Checked key props in NoteList — used `note.id` correctly, not array index
- No bugs found
- Noted: `useEffect` sync in NoteForm resets unsaved edits if `editingNote` reference changes mid-edit — acceptable tradeoff at this scale, flagged for awareness



## Prompt 2

**Prompt:** Add localStorage persistence — notes should save on every change and load on mount.

**Result:** Added loadNotes() with try/catch + Array.isArray guard for safe parsing, 

useState(loadNotes) as lazy initializer, useEffect([notes]) to persist on every change.

**Review:** Checked for JSON.parse crash risk on corrupted data — handled via try/catch.

Checked Array.isArray guard — present, protects against non-array valid JSON. 

useEffect dependency array correctly scoped to [notes] only. No bugs found.

## Prompt 3

**Prompt:** Add a tag filter dropdown above the note list that filters notes by tag.

**Result:** Added dropdown with deduped tags, filtered note list, and auto-reset of 

filter if selected tag no longer exists.

**Review:** Found tags were matched case-sensitively — "work" and "Work" would appear 

as separate filter options instead of being unified. 

**Manual fix:** Normalized tag comparison to lowercase for deduping/filtering while 

preserving original casing for display (used a Map keyed by lowercase tag instead 

of a Set).