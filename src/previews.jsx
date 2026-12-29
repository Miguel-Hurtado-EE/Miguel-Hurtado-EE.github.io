import { Link } from 'react-router-dom'
import Diagram from './Diagram.jsx'
import { projects, slugOf, upcoming } from './projects.js'

// Goes to one project. The menu grows the part marked `morph-from` into
// the part of that page with the same data-morph.
function Item({ to, id, className = '', children, ...props }) {
  return (
    <Link
      to={to}
      className={`preview-item ${className}`}
      data-morph={id}
      tabIndex={-1}
      draggable={false}
      {...props}
    >
      {children}
    </Link>
  )
}

// A picture of public/resume.pdf, updated whenever the resume changes.
export function ResumePreview() {
  return <img className="preview-page" src="/previews/resume.webp" alt="" />
}

export function WorkPreview() {
  return [...projects, ...upcoming].map(
    ({ title, diagram, tone, date, status }) => (
      <Item
        key={title}
        to={`/projects#${slugOf(title)}`}
        id={slugOf(title)}
        className="preview-project"
      >
        <div className={`morph-from project-visual project-visual--${tone}`}>
          <Diagram name={diagram} />
        </div>
        <p className="preview-title">{title}</p>
        <p className="preview-note">
          {status} · {date}
        </p>
      </Item>
    ),
  )
}

const CONTACTS = [
  ['Email', 'Miguel.Hurtad1999@gmail.com'],
  ['LinkedIn', 'Experience and connections'],
  ['GitHub', 'Repositories and source code'],
]

export function ContactPreview() {
  return CONTACTS.map(([name, note]) => (
    <div key={name} className="preview-contact">
      <p className="preview-title">{name}</p>
      <p className="preview-note">{note}</p>
    </div>
  ))
}
