// This file shows the CORRECT version of the most common JSX mistakes.
// The wrong version of each one is in a comment. Type the wrong version
// in an exercise file and read the error Vite shows you!

export default function CommonMistakes() {
  return (
    <>
      {/* ❌ <div class="box">            ✅ <div className="box"> */}
      <div className="box">1) class -&gt; className</div>

      {/* ❌ <img src="/avatar.svg">      ✅ <img src="/avatar.svg" /> */}
      <div className="box">
        2) Unclosed tag
        <br />
        <img className="avatar" src="/avatar.svg" alt="" />
      </div>

      {/* ❌ return <h1>a</h1><p>b</p>    ✅ wrap both in <>...</> */}
      <div className="box">3) More than one root element</div>

      {/* ❌ function card() {...}        ✅ function Card() {...} */}
      <div className="box">4) Component name starts with a lowercase letter</div>

      {/* ❌ style="color: red"           ✅ style={{ color: 'red' }} */}
      <div className="box" style={{ color: 'crimson' }}>
        5) A string style instead of an object
      </div>

      {/* ❌ <label for="a">              ✅ <label htmlFor="a"> */}
      <div className="box">
        <label htmlFor="mistake-input">6) for -&gt; htmlFor </label>
        <input id="mistake-input" />
      </div>

      {/* ❌ forgetting export default    ✅ export default function ... */}
      <div className="box">7) Forgetting the export (error: "does not provide an export named default")</div>
    </>
  )
}
