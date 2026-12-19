export default function ProfileCard() {
  return (
    <div className="box" style={{ textAlign: 'center' }}>
      <img className="avatar" src="/avatar.svg" alt="" style={{ margin: '0 auto 8px' }} />
      <h3>Full Name</h3>
      <p className="muted">Front-end developer</p>
      <button className="btn">Follow</button>
    </div>
  )
}
