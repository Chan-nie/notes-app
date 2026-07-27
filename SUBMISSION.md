# Notes App — AI-Assisted Development Submission

**Assignment:** React App Development with AI (Week 3, Frontend AI Engineering track)
**App:** Notes CRUD app (React + localStorage)
**Repo:** https://github.com/Chan-nie/notes-app

---

## 1. The Application

A Notes manager built with React (Vite) and localStorage persistence. Features:
- Create, edit, and delete notes (title, content, tag)
- Notes persist across refreshes via localStorage
- Filter notes by tag (case-insensitive, deduplicated tag list)
- Clean two-column layout (form + note list)

Built using **Cursor** (initial development) and **GitHub Copilot** (continued after hitting Cursor's usage limit) as AI development assistants throughout.

---

## 2. Prompts Used

**Prompt 1 — Scaffold**
> Create a Notes CRUD app in React. State: array of notes with {id, title, content, tag, createdAt}. Components: App, NoteForm (add/edit), NoteList, NoteItem. Use functional components and hooks only.

**Prompt 2 — Persistence**
> Add localStorage persistence — notes should save on every change and load on mount.

**Prompt 3 — Tag filtering**
> Add a tag filter dropdown above the note list that filters notes by tag.

---

## 3. How AI Assisted

AI (Cursor, then Copilot after switching tools mid-project) handled the bulk of implementation speed: scaffolding all four components with working state management in one pass, wiring up `useState`/`useEffect` correctly for localStorage load-on-mount and save-on-change, and building a working tag filter with deduplication and an auto-reset when a filtered tag no longer exists in the data.

This meant I could move fast through standard CRUD boilerplate and focus my own time on **reviewing the generated code for correctness** rather than writing it from scratch — checking ID generation strategy, key prop usage, effect dependency arrays, and edge cases like corrupted localStorage data or case-sensitive tag matching.

Switching from Cursor to Copilot partway through (after hitting Cursor's request limit) was a useful forcing function: it made clear that the *workflow* — prompt, generate, review, verify — matters more than the specific tool, since both produced usable code once given the same clear, scoped prompts.

---

## 4. Manual Improvements & Corrections

**Reviewed and confirmed correct (no changes needed):**
- ID generation used `crypto.randomUUID()` rather than `Date.now()`, avoiding collision risk — verified this was intentional and correct.
- `key={note.id}` used correctly in list rendering rather than array index.
- localStorage load logic wrapped in `try/catch` with an `Array.isArray()` guard, protecting against corrupted or manually-edited storage data.
- `useEffect` dependency arrays scoped correctly, avoiding unnecessary re-renders or write loops.

**Bug found and manually fixed:**
- **Case-sensitive tag matching.** The AI-generated tag filter treated `"work"` and `"Work"` as two distinct tags — they'd appear as separate options in the filter dropdown instead of being unified. I fixed this by normalizing tag comparison to lowercase (using a `Map` keyed by lowercase tag) while preserving the original casing for display in the dropdown and note list. This was a genuine gap in the AI's output — the tag filter "worked" in the sense that it filtered correctly, but the lack of normalization would have created a confusing, fragmented tag list in real use.

```javascript
// Before (AI-generated)
const tags = useMemo(() => {
  const unique = new Set(
    notes.map((note) => note.tag.trim()).filter(Boolean),
  )
  return [...unique].sort((a, b) => a.localeCompare(b))
}, [notes])

// After (manual fix)
const tags = useMemo(() => {
  const unique = new Map()
  notes.forEach((note) => {
    const trimmed = note.tag.trim()
    if (trimmed) unique.set(trimmed.toLowerCase(), trimmed)
  })
  return [...unique.values()].sort((a, b) => a.localeCompare(b))
}, [notes])
```

---

## 5. Reflection

The main value of using AI here wasn't just speed — it was that it freed up my attention to focus specifically on correctness review rather than syntax and boilerplate. Most of the generated code was solid on the first pass, which meant my job shifted from "debugging broken code" to "auditing working code for subtle gaps" — the tag case-sensitivity issue being the clearest example of something that runs fine but isn't actually correct until checked against real usage.