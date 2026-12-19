// The core JSX rules (part 2 goes deeper)

export default function JsxRules() {
  return (
    // Rule 1: return only ONE root element.
    //         To avoid an extra div, wrap everything in <> ... </> (a Fragment).
    <>
      {/* Rule 2: this is how you write a comment inside JSX */}

      {/* Rule 3: write className instead of class */}
      <h2 className="badge">JSX rules</h2>

      {/* Rule 4: every tag must be closed, even img, input and br */}
      <img className="avatar" src="/avatar.svg" alt="Sample avatar" />
      <br />
      <input placeholder="Type your name" />

      {/* Rule 5: attributes are camelCase (tabIndex, htmlFor, ...) */}
      <p>
        <label htmlFor="email">Email: </label>
        <input id="email" type="email" tabIndex={0} />
      </p>

      {/* Rule 6: components start with a capital letter, HTML tags with lowercase */}
      <p className="muted">
        <code>&lt;div&gt;</code> is an HTML tag, <code>&lt;Div&gt;</code> is a component named Div.
      </p>
    </>
  )
}
