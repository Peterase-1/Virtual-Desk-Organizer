# Virtual Desk Organizer

A minimal, visual workspace for quickly arranging notes, todos, reminders, and resources — just like a real desk.

## 🏆 Problem It Solves

People (students, remote workers, office staff) often have scattered notes, sticky reminders, and random files across devices. Existing task tools (Trello, Notion) can feel too heavy or overwhelming. This Virtual Desk Organizer provides a lightweight, visual solution.

## 🎯 Target Users

*   **Students:** Organize class notes, assignments, deadlines.
*   **Office Workers:** Manage tasks, meeting notes, quick memos.
*   **Freelancers/Creators:** Arrange ideas, client notes, drafts.
*   **Teams:** Shared boards for simple collaboration (future expansion).

## ✨ Core Features (MVP)

*   **Sticky Notes & Cards:** Add quick notes with drag-drop positioning and change color (pastel palette for simplicity).
*   **Task Manager Widget:** Todo list with check/uncheck functionality and categories (Work, Study, Personal).
*   **Calendar/Reminder Block:** Small calendar view with the ability to drag tasks onto the calendar for deadlines.
*   **Local Persistence:** Save desk layout and notes in LocalStorage.

## 🚀 Advanced Features (Real-World Expansion)

*   **Multiple Desks/Workspaces:** e.g., “School Desk”, “Work Desk”, “Side Project Desk”.
*   **Collaboration Mode:** Shared desk for group projects.
*   **Search & Filter:** Quickly find notes/resources.
*   **Export Desk Snapshot:** Export to PDF or image (share your desk layout).
*   **Dark/Light Mode:** Simple toggle for modern look.
*   **Cloud Sync (Future):** With login via Firebase or Node backend.

## 🎨 UI/UX Goals

*   **Clean & Modern:** Flat, pastel or minimal colors (not overwhelming).
*   **Real Desk Feel:** Cards, notes, and widgets arranged freely (drag-drop).
*   **Simple Interaction:** Click → add note/task, drag → rearrange.
*   **Minimal Navigation:** The desk is the workspace.

## 🧩 React Component Ideas

*   `DeskCanvas`: Main area (drag-drop surface).
*   `StickyNote`: Small text note widget.
*   `TaskList`: Checklist widget.
*   `CalendarBlock`: Calendar/reminder widget.
*   `ResourcePin`: Saved link/file icon widget.
*   `Toolbar`: Add new widget, theme toggle.
*   `DeskManager`: Switch between multiple desks.

## 🌍 Impact on Community

*   **Students:** Keep study resources, assignments, and reminders in one visual place.
*   **Workers:** Organize quick meeting notes + tasks without bloated tools.
*   **Teams:** Light collaboration alternative to Trello/Notion for small groups.
*   **Mental Health Boost:** Clean digital space reduces stress compared to cluttered apps.

## 📅 Development Roadmap (Phases)

*   **Phase 1 (GitHub MVP):** Sticky notes, tasks, drag-drop desk, localStorage save.
*   **Phase 2 (Enhancement):** Add calendar, multiple desks, search.
*   **Phase 3 (Community Impact):** Add cloud sync + group desk sharing.

## 🚀 How to Run

1.  **Extract the zip file** (if you received the project as a zip).
2.  **Navigate to the project folder:** `cd virtual-desk-organizer`
3.  **Install dependencies:** `pnpm install` (or `npm install` if you prefer npm)
4.  **Start development server:** `pnpm run dev` (or `npm run dev`)
5.  **Open your browser** to the provided localhost URL (usually `http://localhost:5173/` or `http://localhost:5174/`).

This project uses React with Vite, Tailwind CSS, and shadcn/ui components for a professional, modern experience. All your notes, tasks, and and reminders are automatically saved to your browser's local storage.


