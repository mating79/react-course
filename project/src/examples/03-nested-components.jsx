// Components nest inside each other and form a "tree":
//
//   Page
//   ├── Header
//   │    └── Logo
//   ├── Article
//   └── Footer
//
// This is the tree you see in React DevTools (Components tab).

function Logo() {
  return <strong>⚛️ RadioScript</strong>
}

function Header() {
  return (
    <header className="box row" style={{ alignItems: 'center' }}>
      <Logo />
      <span className="muted">Learn React from zero</span>
    </header>
  )
}

function Article() {
  return (
    <article className="box">
      <h2>What is a component?</h2>
      <p>An independent, reusable piece of the user interface.</p>
    </article>
  )
}

function Footer() {
  return <footer className="box muted">© 2026. All rights reserved.</footer>
}

export default function Page() {
  return (
    <>
      <Header />
      <Article />
      <Footer />
    </>
  )
}
