import { createElement } from 'react'

// JSX is NOT valid JavaScript. The build tool (Vite) translates it
// into plain function calls before the browser ever sees it.
//
// These two components produce EXACTLY the same result:

// 1) Written with JSX (what we normally do)
function WithJsx() {
  return (
    <div className="box">
      <h2 className="badge">With JSX</h2>
      <p>Nice to read.</p>
    </div>
  )
}

// 2) Written by hand with createElement(type, props, ...children)
//    (roughly what the build tool turns the JSX above into)
function WithoutJsx() {
  return createElement(
    'div',
    { className: 'box' },
    createElement('h2', { className: 'badge' }, 'Without JSX'),
    createElement('p', null, 'Same output, harder to read.'),
  )
}

export default function JsxUnderTheHood() {
  return (
    <>
      <WithJsx />
      <WithoutJsx />
      <p className="muted">
        Open the Elements tab in DevTools: both boxes produce the same HTML.
        That is why you never need to write <code>import React</code> just to use JSX.
      </p>
    </>
  )
}
