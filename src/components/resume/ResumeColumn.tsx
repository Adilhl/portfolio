type Item = {
  title: string
  subtitle: string
  description: string
}

type Props = {
  heading: string
  items: Item[
    
  ]
}

export default function ResumeColumn({ heading, items }: Props) {
  return (
    <div className="resume-one__single">
      <div className="resume-one__single-title">
        <h2>{heading}</h2>
      </div>
      <ul className="resume-one__single-list">
        {items.map((item, i) => (
          <li key={i} className="resume-one__single-item">
            <h5>{item.title}</h5>
            <p className="one">{item.subtitle}</p>
            <p className="two">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
