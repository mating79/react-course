// Inside JSX, curly braces { } let us write "any JavaScript expression".

const userName = 'Alex'
const year = 2026
const skills = ['HTML', 'CSS', 'JavaScript']
const theme = { bg: '#eef2ff', color: '#4338ca' }

// We compute the date OUTSIDE the component so rendering stays "pure"
// (same input, same output; explained in part 3).
const isMorning = new Date().getHours() < 12

function formatPrice(price) {
  return '$' + price.toLocaleString('en-US')
}

export default function JsxExpressions() {
  return (
    <>
      <div className="box">
        <h2>Variables</h2>
        <p>Hello {userName}, happy {year}!</p>
      </div>

      <div className="box">
        <h2>Calculations and function calls</h2>
        <p>2 + 3 = {2 + 3}</p>
        <p>Price: {formatPrice(1250)}</p>
        <p>Number of skills: {skills.length}</p>
      </div>

      <div className="box">
        <h2>Conditions (ternary operator)</h2>
        <p>{isMorning ? 'Good morning ☀️' : 'Good evening 🌙'}</p>
      </div>

      <div className="box">
        <h2>Styles: double braces!</h2>
        {/* Outer braces = "I am entering JavaScript land"
            Inner braces = a JavaScript object */}
        <p style={{ background: theme.bg, color: theme.color, padding: 8 }}>
          This paragraph has an inline style.
        </p>
      </div>

      <div className="box">
        <h2>Dynamic attributes</h2>
        <img className="avatar" src="/avatar.svg" alt={'Avatar of ' + userName} />
      </div>
    </>
  )
}
