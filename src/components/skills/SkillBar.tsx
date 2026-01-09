type Props = {
  label: string
  percent: number
  dark?: boolean
}

export default function SkillBar({ label, percent, dark }: Props) {
  return (
    <div className="skills-one__single">
      <div className="skills-one__single-title">
        <h4>{label}</h4>
      </div>
      <div className="bar">
        <div
          className={`bar-inner count-bar ${dark ? "bg" : ""}`}
          style={{ width: `${percent}%` }}
        >
          <div className="skill-percent">
            <span className="count-text">{percent}</span>
            <span className="percent">%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
