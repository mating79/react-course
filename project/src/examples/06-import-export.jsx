import Badge from './06-badge.jsx'                 // export default -> no braces
import { Title, Note } from './06-parts.jsx'       // named export   -> with braces

export default function ImportExport() {
  return (
    <div className="box">
      <Title />
      <Note />
      <Badge />
      <p className="muted" style={{ marginTop: 16 }}>
        Rule of thumb: each file has one main component, exported with{' '}
        <code>export default</code>.
      </p>
    </div>
  )
}
