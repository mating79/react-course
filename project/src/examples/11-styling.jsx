import './11-styling.css'                 // Way 1: global CSS file
import styles from './11-styling.module.css' // Way 2: CSS Module (an object of class names)

// Way 3: an inline style object (we use it for small, one-off tweaks)
const inlineStyle = { background: '#fef3c7', padding: 12, borderRadius: 8 }

export default function Styling() {
  return (
    <>
      <div className="styled-note">
        <strong>Way 1 - global CSS file.</strong> Simple and familiar.
        Careful: the class names are global to the whole app.
      </div>

      <div className={styles.card}>
        <h3 className={styles.title}>Way 2 - CSS Module</h3>
        <p>
          The class is written as <code>styles.card</code>. Vite renames it
          (inspect the element to see the generated name).
        </p>
      </div>

      <div style={inlineStyle}>
        <strong>Way 3 - inline style object.</strong> Good for tiny tweaks,
        but no hover states or media queries.
      </div>

      <p className="muted" style={{ marginTop: 16 }}>
        Later (part 14) we meet utility-first CSS such as Tailwind. The three
        ways above work everywhere, so learn them first.
      </p>
    </>
  )
}
