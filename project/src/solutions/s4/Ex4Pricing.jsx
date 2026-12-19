function BasicPlan() {
  return (
    <div className="box">
      <h3>Basic</h3>
      <p style={{ fontSize: 28 }}>${(0).toLocaleString('en-US')}/mo</p>
      <ul>
        <li>Access to articles</li>
        <li>Community support</li>
        <li>One project</li>
      </ul>
      <button className="btn">Choose</button>
    </div>
  )
}

function ProPlan() {
  return (
    <div className="box" style={{ borderColor: 'var(--accent)' }}>
      <span className="badge">Recommended</span>
      <h3>Pro</h3>
      <p style={{ fontSize: 28 }}>${(19).toLocaleString('en-US')}/mo</p>
      <ul>
        <li>Everything in Basic</li>
        <li>Full course videos</li>
        <li>Extra exercises</li>
        <li>Email support</li>
      </ul>
      <button className="btn">Choose</button>
    </div>
  )
}

function TeamPlan() {
  return (
    <div className="box">
      <h3>Team</h3>
      <p style={{ fontSize: 28 }}>${(79).toLocaleString('en-US')}/mo</p>
      <ul>
        <li>Everything in Pro</li>
        <li>Up to 10 people</li>
        <li>Consulting session</li>
      </ul>
      <button className="btn">Choose</button>
    </div>
  )
}

export default function Ex4Pricing() {
  return (
    <div className="row">
      <BasicPlan />
      <ProPlan />
      <TeamPlan />
    </div>
  )
}
