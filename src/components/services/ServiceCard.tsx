type Props = {
  icon: string
  title: string
  description: string
  delay?: string
}

export default function ServiceCard({ icon, title, description, delay }: Props) {
  return (
    <div className={`col-xl-4 col-lg-6 col-md-6 wow fadeInUp`} data-wow-delay={delay}>
      <div className="services-one__single">
        <div className="services-one__single-icon">
          <i className={icon}></i>
        </div>
        <div className="services-one__single-content">
          <div className="services-one__single-text">
            <h4><a href="services-details.html">{title}</a></h4>
            <p>{description}</p>
          </div>
          <div className="services-one__single-btn">
            <a href="services-details.html" className="thm-btn">
              <span>View Services</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
