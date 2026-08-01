# Project 03 — Quest Tracker (CRUD)

> **🛠️ Stack for this lesson** — Vanilla JS / browser fetch / JSONPlaceholder.
> 📥 Template: [/learn/w35/template/project-03-quest-tracker](/learn/w35/template/project-03-quest-tracker)

A full task-management app backed by JSONPlaceholder (which echoes responses but doesn't persist — you'll layer `localStorage` on top to keep changes across reloads). The HTML, modal, filters, search bar, status/priority badge styling, and DOM helpers are wired up. You'll write all four CRUD operations and the search/filter/stats glue.

**Time:** ~3 hours · **Concept:** Capstone for Concepts 04 (POST/PUT/DELETE)

---

## What You'll Build

Seven TODOs in `script.js`:

| # | TODO | Verb / function |
|---|------|-----------------|
| 1 | `createQuest()` — POST /todos | POST |
| 2 | `getQuests()` — GET /todos with localStorage fallback | GET |
| 3 | `updateQuest()` — PUT /todos/:id | PUT |
| 4 | `deleteQuest()` — DELETE /todos/:id | DELETE |
| 5 | `searchQuests(term)` — case-insensitive title filter | (local) |
| 6 | `applyFilters()` — combine status + priority + category | (local) |
| 7 | `initialize()` — wire it all up on `DOMContentLoaded` | (local) |

The `displayQuest`, modal show/hide, message toasts, and stats panel are done.

## Run It

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. JSONPlaceholder accepts all CRUD verbs — none of them actually mutate the server, so your `localStorage` layer is what makes the app feel real.

## Required

1. All four CRUD verbs work end-to-end (visible in DevTools → Network).
2. Each request includes a Bearer token in the `Authorization` header (use the `API_CONFIG.authToken`).
3. Quests survive reloads (`localStorage` is the source of truth between page loads).
4. Search filters in real time as the user types.
5. Status + priority + category filters compose (multiple at once).
6. The stats panel updates after every CRUD action.

## Suggested Time Split

- 60 min: TODOs 1 + 2 (POST + GET) — the foundation
- 45 min: TODOs 3 + 4 (PUT + DELETE)
- 30 min: TODOs 5 + 6 (search + filter)
- 15 min: TODO 7 (init wiring) + smoke tests
- 30 min: stretch + reflection

## Verify

- [ ] Create a quest → it appears in the list, the Network tab shows a POST, and refreshing the page keeps it.
- [ ] Edit a quest → Network shows a PUT, and the card reflects the new data.
- [ ] Delete a quest → confirmation prompt appears; on accept, Network shows DELETE and the card disappears.
- [ ] Search for "report" → only quests whose title contains "report" remain visible.
- [ ] Filter by status `pending` and priority `high` simultaneously → only quests matching both show.
- [ ] DevTools → Application → Local Storage shows `quests` JSON that matches the visible list.
- [ ] Stats panel (total / completed / pending counts) updates after every CRUD action.

## Stretch

Pick one and write a short note in your reflection about what you tried:
- Add **due dates** with overdue highlighting (red border on past-due quests).
- Add **drag-and-drop** reordering (HTML5 drag events) and persist the order.
- Add **categories with custom colors** that the user can edit at runtime.

## Grading Rubric

| Category | Weight | What we look for |
|----------|--------|-----------------|
| All 4 CRUD verbs work | 35% | POST/GET/PUT/DELETE all visible in Network tab |
| localStorage persistence | 15% | Reloading keeps state |
| Search + filters | 20% | Real-time, composable |
| Error handling | 10% | No silent failures; user-visible errors |
| Code quality | 10% | No commented-out solutions; clear function boundaries |
| UX polish | 10% | Loading states, success/error toasts, confirm before delete |

## 🪞 Reflect on Your Work

Answer in 2-3 sentences each, in this README under your TODO commits. Your tutor reads these as part of grading.

1. **What did you learn that you didn't know before?** Pick the most surprising thing — JSONPlaceholder's behavior on POST, the difference between PUT and PATCH semantics in your code, a localStorage edge case.
2. **How did you collaborate with AI?** If you used Claude / ChatGPT / Cursor / Copilot, what part of the work did *you* contribute — the prompt, the verification, the design decision, the bug-fix? If you didn't use AI, what was the hardest thing to figure out alone?
3. **How do you know your code works?** Describe one specific thing you did to confirm — Network tab inspection of each verb, a deliberate failure (invalid id) you handled, the localStorage entries you read after each action.

> AI is a great collaborator. Owning your thinking, verifying the output, and explaining your design choices is what *learning* looks like in this course.

## Submit

When the Verify checklist is green, head to **[/learn/w35/certification](/learn/w35/certification)** and submit your project link with a short screen recording showing create → edit → delete → search → filter.

<!-- claude-template-fix: readme-v3 -->
