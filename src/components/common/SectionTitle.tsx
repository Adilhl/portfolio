type Props = {
  tagline: string
  title: string
  center?: boolean
}

export default function SectionTitle({ tagline, title, center }: Props) {
  return (
    <div className={`section-title ${center ? "text-center" : ""}`}>
      <div className="section-title__tagline">
        {center && <div className="line1"></div>}
        <p>{tagline}</p>
        <div className="line2"></div>
      </div>
      <h2 className="section-title__title">{title}</h2>
    </div>
  )
}
