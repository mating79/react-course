# Part 1 Exercises

> Run: `cd project && npm install && npm run dev`
> The starter file of each exercise is in `project/src/exercises/`. Solutions are in `project/src/solutions/`. **Try on your own first!**

---

## Exercise 1 - About me ⭐

**File:** `src/exercises/Ex1AboutMe.jsx`

Build an "About me" page using JSX tags:

- [ ] An `<h1>` with your name
- [ ] An `<img>` with src `/avatar.svg` and a meaningful `alt`
- [ ] A paragraph about yourself
- [ ] A list of 3 skills using `<ul>` and `<li>`
- [ ] An external link with `target="_blank"` (and `rel="noreferrer"`)

**Goal:** practice the JSX rules (single root, closed tags, `className`).
**Solution:** `src/solutions/s1/`

---

## Exercise 2 - ProfileCard ⭐⭐

**File:** `src/exercises/Ex2ProfileCard.jsx`

1. Create a new file next to the starter: `ProfileCard.jsx`.
2. Write the `ProfileCard` component in it: avatar + name + job title + a "Follow" button.
3. Export it with `export default`.
4. Import it in `Ex2ProfileCard.jsx` and show it **three times** (side by side inside `<div className="row">`).

**Goal:** create a component, use a separate file, import and export.
**Think:** why did all three cards come out the same? (Answer in part 3: props)
**Solution:** `src/solutions/s2/`

---

## Exercise 3 - HTML to JSX ⭐⭐

**Files:** `src/exercises/ex3-source.html` (source) and `Ex3HtmlToJsx.jsx` (your answer)

Convert the HTML in `ex3-source.html` to JSX. At least these 7 things must change:

- [ ] `class` -> `className`
- [ ] `style="..."` -> `style={{ ... }}`
- [ ] `for` -> `htmlFor`
- [ ] `tabindex` -> `tabIndex`
- [ ] Unclosed tags (`<img>`, `<br>`, `<input>`)
- [ ] Multiple roots -> a `Fragment`
- [ ] HTML comments -> `{/* */}`

**Goal:** the skill of turning existing HTML into JSX (you will do this a lot in real life).
**Solution:** `src/solutions/s3/`

---

## Exercise 4 (challenge) - Pricing page ⭐⭐⭐

**File:** `src/exercises/Ex4Pricing.jsx`

Build three separate components: `BasicPlan`, `ProPlan`, `TeamPlan`. Each one is a card with:

- [ ] The plan name (`h3`)
- [ ] The monthly price (format it with `toLocaleString('en-US')`)
- [ ] A list of 3 or 4 features
- [ ] A "Choose" button

Show the three plans side by side inside `<div className="row">`.

**Bonus:** `ProPlan` has a "Recommended" `badge` and a different border color.
**Solution:** `src/solutions/s4/`

---

## 🐞 Bug hunt

Each snippet below has one or more bugs. Find them yourself (paste the snippet into an exercise file and read Vite's message). Answers are at the bottom.

### Bug A

```jsx
export default function App() {
  return (
    <h1>Title</h1>
    <p>Text</p>
  )
}
```

### Bug B

```jsx
function profile() {
  return <div class="card">Hello</div>
}

export default function App() {
  return <profile />
}
```

### Bug C

```jsx
export default function App() {
  return (
    <>
      <label for="name">Name</label>
      <input id="name">
      <img src="/avatar.svg" alt="Avatar">
    </>
  )
}
```

### Bug D

```jsx
export default function App() {
  return <p style="color: red; font-size: 20px">Red text</p>
}
```

### Bug E

```jsx
// Card.jsx
function Card() {
  return <div>Card</div>
}

// App.jsx
import Card from './Card.jsx'
export default function App() {
  return <Card />
}
```

### Bug F

```jsx
const name = 'Alex'

export default function App() {
  return <p>Hello ${name}</p>
}
```

---

### Bug hunt answers

**A)** Two root elements. Wrap both in `<> ... </>`.

**B)** (1) A component name must start with a capital letter: `Profile`. (2) `class` -> `className`. With a lowercase name, React treats `<profile />` as an unknown HTML tag.

**C)** (1) `for` -> `htmlFor`. (2) `<input>` and `<img>` must be closed: `<input id="name" />`, `<img ... />`.

**D)** `style` must be an object: `style={{ color: 'red', fontSize: 20 }}` (note: `font-size` becomes `fontSize`).

**E)** `Card.jsx` forgot `export default function Card()`; without it the import above fails.

**F)** This one does not throw an error, but the output is wrong: the page shows "Hello $Alex". `${...}` only means something inside a template literal (with backticks). In JSX you only need `{name}`, and the `$` is treated as plain text: `<p>Hello {name}</p>`.
