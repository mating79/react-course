import './card.css'
import CardHeader from './CardHeader.jsx'
import Avatar from './Avatar.jsx'
import SkillList from './SkillList.jsx'
import ContactLinks from './ContactLinks.jsx'

// Part 1 project: Digital Business Card
// This project grows in the next parts:
//   Part 3: data comes in through props      Part 4: skills are built with map
//   Part 5: light/dark mode with state       Part 7: a "send message" form
export default function DigitalCard() {
  return (
    <article className="dcard">
      <CardHeader />
      <div className="dcard-body">
        <Avatar />
        <SkillList />
        <ContactLinks />
      </div>
      <footer className="dcard-footer">Built with React · Part 1</footer>
    </article>
  )
}
