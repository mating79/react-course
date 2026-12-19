// 1) Define a component: a function whose name starts with a CAPITAL letter.
function Greeting() {
  return (
    <div className="box">
      <h2>Hello!</h2>
      <p>This is the <code>Greeting</code> component.</p>
    </div>
  )
}

// 2) Use a component: like an HTML tag, but capitalized.
//    Every time you write it, a fresh copy is created.
export default function FirstComponent() {
  return (
    <>
      <Greeting />
      <Greeting />
      <Greeting />
    </>
  )
}
