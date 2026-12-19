// What changed compared to the HTML:
//  1) class -> className             5) tabindex -> tabIndex
//  2) style="..." -> style={{ }}      6) <img>, <br>, <input> are now closed
//  3) for -> htmlFor                 7) HTML comment -> {/* */}
//  4) multiple roots -> wrapped in <> ... </>
export default function Ex3HtmlToJsx() {
  return (
    <>
      {/* navbar */}
      <nav className="navbar" style={{ background: '#1e293b', padding: 12 }}>
        <a className="brand" href="/" style={{ color: 'white' }}>
          RadioScript
        </a>{' '}
        <a href="/tutorials" tabIndex={0} style={{ color: 'white' }}>
          Tutorials
        </a>
      </nav>

      {/* hero */}
      <section className="hero">
        <h1>Learn React from zero</h1>
        <img className="avatar" src="/avatar.svg" alt="Avatar" />
        <br />
        <label htmlFor="email">Enter your email:</label>{' '}
        <input id="email" type="email" placeholder="you@example.com" />
      </section>

      {/* footer */}
      <footer>© 2026</footer>
      <p>This paragraph is outside the footer</p>
    </>
  )
}
