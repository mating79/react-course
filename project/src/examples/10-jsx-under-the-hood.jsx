import { createElement } from 'react'

// JSX is NOT valid JavaScript. The build tool (Vite) translates it
// into plain function calls before the browser ever sees it.
//
// These two components produce EXACTLY the same result:

// 1) Written with JSX (what we normally do)
function WithJsx() {
  return (
    <div className="box">
      <h2 className="badge">Hello React!</h2>
      <p>The same element tree.</p>
    </div>
  )
}

// 2) Written by hand with createElement(type, props, ...children)
//    (roughly what the build tool turns the JSX above into)
function WithoutJsx() {
  return createElement(
    'div',
    { className: 'box' },
    createElement('h2', { className: 'badge' }, 'Hello React!'),
    createElement('p', null, 'The same element tree.'),
  )
}

export default function JsxUnderTheHood() {
  return (
    <>
      <h3>With JSX</h3>
      <WithJsx />
      <h3>Without JSX</h3>
      <WithoutJsx />
      <p className="muted">
        Open the Elements tab in DevTools: both boxes produce the same HTML.
        That is why you never need to write <code>import React</code> just to use JSX.
      </p>
    </>
  )
}
