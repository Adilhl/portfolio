import SectionTitle from "../common/SectionTitle"
import ServiceCard from "./ServiceCard"

export default function ServicesSection() {
  return (
    <section className="services-one">
      <div className="container">
        <div className="services-one__top">
          <SectionTitle
            tagline="Our Services"
            title="The Ease-Service Process"
          />
          <div className="services-one__top-btn">
            <a href="services.html" className="thm-btn">
              <span>View All Services</span>
              <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>

        <div className="row">
          <ServiceCard
            icon="icon-web-design"
            title="UI/UX Design"
            description="I design modern and user-friendly mobile app interfaces."
            delay="100ms"
          />
          <ServiceCard
            icon="icon-branding"
            title="Brand Identity Design"
            description="I craft unique brand identities that connect with your audience."
            delay="200ms"
          />
          <ServiceCard
            icon="icon-user-experience"
            title="Mobile App Design"
            description="Seamless and engaging mobile experiences."
            delay="300ms"
          />
        </div>
      </div>
    </section>
  )
}
