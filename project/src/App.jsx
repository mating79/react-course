import { groups } from './registry.js'
import Menu from './Menu.jsx'

// The URL (for example "?demo=02") decides which example is shown.
// Links reload the page, so we do not need state yet.
const demoId = new URLSearchParams(window.location.search).get('demo')
const current = groups
  .flatMap((group) => group.items)
  .find((item) => item.id === demoId)

export default function App() {
  if (!current?.Component) {
    return <Menu groups={groups} />
  }

  const Demo = current.Component

  return (
    <>
      <nav className="topbar">
        <a href="./">&larr; Menu</a>
        <strong>{current.title}</strong>
      </nav>
      <main className="stage">
        <Demo />
      </main>
    </>
  )
}
