// Example of "named exports": a file can have many of them,
// and when importing we must use the exact same name inside { }.
export function Title() {
  return <h2>Title from the parts file</h2>
}

export function Note() {
  return <p className="muted">Note from the parts file</p>
}
