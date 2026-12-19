// Menu of examples and exercises for this part.
// This file is "infrastructure": no need to understand .map yet (part 4).
export default function Menu({ groups }) {
  return (
    <div className="menu">
      <h1>React Course - Part 1</h1>
      <p className="muted">
        Pick an example. The code of each one lives in the <code>src</code> folder.
      </p>
      {groups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          <ul>
            {group.items.map((item) => (
              <li key={item.id}>
                <a href={item.href ?? `?demo=${item.id}`}>
                  {item.title}
                  {item.note && <small>{item.note}</small>}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
