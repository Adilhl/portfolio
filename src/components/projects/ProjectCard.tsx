type Props = {
  image: string
  title: string
  subtitle: string
}

export default function ProjectCard({ image, title, subtitle }: Props) {
  return (
    <div className="swiper-slide">
      <div className="project-one__single">
        <div className="project-one__single-img-box">
          <div className="project-one__single-img">
            <img src={image} alt={title} />
            <div className="project-one__single-btn">
              <a href="project-details.html">Live Demo</a>
              <a href="project-details.html">View on GitHub</a>
            </div>
          </div>
        </div>
        <div className="project-one__single-content">
          <div className="project-one__single-text">
            <h3><a href="project-details.html">{title}</a></h3>
            <p>{subtitle}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
