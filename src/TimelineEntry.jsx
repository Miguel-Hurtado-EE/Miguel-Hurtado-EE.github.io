import Sketch from './Sketch.jsx'

export default function TimelineEntry({ item }) {
  return (
    <li className="timeline-item">
      <div className="timeline-mark">
        <img
          className="company-logo"
          src={item.logo}
          alt=""
          width="48"
          height="48"
        />
      </div>
      <p className="timeline-when">{item.dateLabel}</p>
      {item.sketch && <Sketch name={item.sketch} />}
      <div className="timeline-copy">
        <h3>
          {item.roleUrl ? (
            <a href={item.roleUrl} target="_blank" rel="noreferrer">
              {item.role}
            </a>
          ) : (
            item.role
          )}
        </h3>
        <p className="company">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noreferrer">
              {item.company}
            </a>
          ) : (
            item.company
          )}
          {item.location ? ` · ${item.location}` : ''}
        </p>
        {item.note && <p>{item.note}</p>}
        {item.stack && (
          <ul className="stack">
            {item.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}
