# Part 1 Project - Digital Business Card

> The "main thread" project of the series. Every part adds something to it.

## Goal

Build a digital business card out of several separate components, showing your own information.

## Result

```text
┌──────────────────────────┐
│   ░░ Alex Morgan ░░      │  <- CardHeader (gradient background)
│   Front-end developer    │
│        ( avatar )        │  <- Avatar
│         Skills           │  <- SkillList
│  [HTML][CSS][JS][React]  │
│       Get in touch       │  <- ContactLinks
│  🌐 RadioScript          │
│  💻 GitHub               │
│  ✉️ Email                │
│  Built with React        │
└──────────────────────────┘
```

## Component tree

```text
DigitalCard
├── CardHeader
├── Avatar
├── SkillList
└── ContactLinks
```

## Build steps

1. **Folder and files:** inside `src/` create a folder `my-card/` with five files: `DigitalCard.jsx`, `CardHeader.jsx`, `Avatar.jsx`, `SkillList.jsx`, `ContactLinks.jsx`.

2. **`DigitalCard` skeleton:** an `<article>` that renders the four components. For now each of them returns a simple text.

3. **`CardHeader`:** a `<header>` with an `<h1>` (name) and a `<p>` (job title).

4. **`Avatar`:** `<img src="/avatar.svg" alt="..." />`. The image lives in `public/`.

5. **`SkillList`:** an `<h2>` + a `<ul>` with several `<li>` (each with `className="badge"`).

6. **`ContactLinks`:** three links (use `target="_blank"` and `rel="noreferrer"` for external links).

7. **Styling:** write a `card.css` file and import it in `DigitalCard.jsx` (`import './card.css'`).

8. **Display:** render `DigitalCard` inside `App.jsx`.

## Complete version

In `project/src/mini-project/`. Look at it after you tried on your own. It is also in the app menu as "Digital Business Card".

## Personalization ideas

- Change the colors and the header gradient.
- Replace the name, job title and skills with your own.
- Add a new section (for example "About me" or "Projects") as a separate component.
- Center the card on the page.

## How this project grows

| Part | What gets added |
|---|---|
| 3 | Data (name, job title, skills) enters the components through **props** |
| 4 | Skills and links are built from an array with **map** |
| 5 | A **light/dark mode** button using state |
| 7 | A **contact form** |
| 11 | Theme with **Context** |
