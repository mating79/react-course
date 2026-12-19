import { useState } from 'react'

// The same counter as public/vanilla-counter.html, this time with React.
// Do not worry about useState yet (part 5).
// Just look at the SHAPE of the code:
//   - We never say "find this element and change its text".
//   - We only describe: "for this count, the screen looks like this".

function messageFor(count) {
  if (count === 0) return 'No clicks yet'
  if (count <= 5) return 'Keep going!'
  return 'Great! More than 5 clicks 🎉'
}

export default function VanillaVsReact() {
  const [count, setCount] = useState(0)

  return (
    <div className="box">
      <h2>Counter (Declarative way)</h2>
      <div style={{ fontSize: 48 }}>{count}</div>
      <p>{messageFor(count)}</p>
      <button className="btn" onClick={() => setCount(count + 1)}>+1</button>{' '}
      <button className="btn" onClick={() => setCount(0)}>Reset</button>
      <p className="muted" style={{ marginTop: 16 }}>
        <a href="/vanilla-counter.html">See the plain JavaScript version too &rarr;</a>
      </p>
    </div>
  )
}
