type Props = {
  question: string
  answer: string
  active?: boolean
}

export default function FaqItem({ question, answer, active }: Props) {
  return (
    <div className={`accrodion ${active ? "active" : ""}`}>
      <div className="accrodion-title">
        <h4>{question}</h4>
      </div>
      <div className="accrodion-content">
        <div className="inner">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  )
}
