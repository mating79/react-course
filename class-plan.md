# Class Plan - Session 1 (2 hours)

> Instructor file. The full content is in `article.md`.

| Time | Part | What happens in class | Source |
|---|---|---|---|
| 0:00-0:10 | **Course intro** | Introductions, course goal, the 16-session roadmap, the "article + class + project" format | Article §1-3 |
| 0:10-0:18 | **Projects and file structure** | Show the course folder, run the project menu, introduce the business card and the milestone projects | §3-4 |
| 0:18-0:25 | **Getting the best result** | Class rules: type instead of copy, the 20-minute rule, the checklist | §5 |
| 0:25-0:45 | **Why React?** | Counter in plain JS, then the same with React (example 7). Imperative vs Declarative, `UI = f(state)`, library vs framework, the state of React in 2026 | §6 |
| 0:45-1:00 | **Install Node.js and create the project** | Install Node, `node -v`, `npm create vite@latest`, `npm run dev`, HMR, package.json scripts | §7-8 |
| 1:00-1:10 | **Break** | | |
| 1:10-1:20 | **Folder structure** | The path index.html -> main.jsx -> App.jsx, StrictMode, `lang="fa" dir="rtl"` tip | §9 |
| 1:20-1:40 | **Component and JSX** | Examples 1 to 6 (live coding). Stress the component tree and the JSX rules | §10-12 |
| 1:40-1:50 | **In-class exercise** | Exercise 1 and start of exercise 2 (everyone on their own laptop) | `exercises.md` |
| 1:50-2:00 | **Wrap-up** | Review the checklist, common mistakes (example 8), tease props (example 9), homework | §14-16 |

## Practical notes

- **Before class:** run `npm install` once so slow internet does not stall the class. Keep a USB drive or a download link for Node.js ready.
- **React DevTools:** show it in class and keep the component tree open next to the code.
- **Deliberate error:** break example 8 live and read Vite's error message together.
- **Exercises 3 and 4 and the business card project** are homework.
- **What must NOT go deep:** `useState` (only the "shape of the code" in example 7), props (only a teaser in example 9), the Compiler and ViewTransition.

## Homework

1. Exercises 3 and 4
2. The business card project with your own information
3. Read the Quick Start in react.dev (optional)

## New material added to the article (optional for class)

These six topics were added to `article.md` after the first plan. Suggested placement if you have spare minutes:

| Topic | Where it fits | Time |
|---|---|---|
| JavaScript checklist (article §1) | Ask students to read it BEFORE the first meeting | 0 (homework) |
| React in the real world (§6) | Inside "Why React?" | 3 min |
| Install VS Code (§7) | Before installing Node.js | 5 min |
| JSX under the hood (§11, example 10) | After the JSX rules | 5 min |
| Styling: 3 ways (§11, example 11) | After "JavaScript inside JSX" | 7 min |
| Self-quiz (§16) | Last 5 minutes, or as homework | 5 min |

If time is tight, drop the styling and quiz topics to homework.
