import SectionTitle from "../common/SectionTitle";
import ResumeColumn from "./ResumeColumn";

export default function ResumeSection() {
  const educationItems = [
    {
        title: "Master of Computer Science",
        subtitle: "University of Technology - 2015 to 2017",
        description: "Specialized in Software Engineering, graduated with honors."
    },
    {
        title: "Bachelor of Information Technology",
        subtitle: "State University - 2011 to 2015",
        description: "Focused on Web Development and Database Management."
    }
  ];
    const experienceItems = [
        {
            title: "Senior Software Engineer",
            subtitle: "Tech Solutions Inc. - 2018 to Present",
            description: "Lead development of scalable web applications using React and Node.js."
        },
        {
            title: "Frontend Developer",
            subtitle: "Digital Innovations LLC - 2015 to 2018",
            description: "Developed responsive UI components and collaborated with UX designers."
        }
    ];  
    return (
          <section className="resume-one">
            <div className="container">
                <SectionTitle tagline="Resume" title="Our Resume" />
                <div className="row">
                    
                    <div className="col-xl-6 wow fadeInLeft" data-wow-delay="100ms">
                        <div className="resume-one__single">
                            <div className="resume-one__single-title">
                                <h2>Education :-</h2>
                            </div>
                            <ul className="resume-one__single-list">
                                
                                <li className="resume-one__single-item">
                                    <h5>Masteral in Information Technology</h5>
                                    <p className="one">Udemy / Skillshare / Codecademy — Ongoing</p>
                                    <p className="two">
                                        Project-based learning in responsive layout, mobile-first design, and CMS
                                        platforms like WordPress.
                                    </p>
                                </li>
                                <li className="resume-one__single-item">
                                    <h5>Computer Processing Systems</h5>
                                    <p className="one">University of Visual Arts — 2018–2022</p>
                                    <p className="two">
                                        Emphasis on design theory, color psychology, branding, and layout
                                        composition.
                                    </p>
                                </li>
                                <li className="resume-one__single-item">
                                    <h5>Google UX Design Certificate</h5>
                                    <p className="one">Coursera – Google Career Certificates — 2023</p>
                                    <p className="two">
                                        Learned UX research, wireframing, prototyping, and usability testing with
                                        real projects.
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    
                    <div className="col-xl-6 wow fadeInRight" data-wow-delay="100ms">
                        <div className="resume-one__single">
                            <div className="resume-one__single-title">
                                <h2>Experience :-</h2>
                            </div>
                            <ul className="resume-one__single-list">
                                <li className="resume-one__single-item">
                                    <h5>Full Stack Developer</h5>
                                    <p className="one">Udemy / Skillshare / Codecademy — Ongoing</p>
                                    <p className="two">
                                        Project-based learning in responsive layout, mobile-first design, and CMS
                                        platforms like WordPress.
                                    </p>
                                </li>
                                <li className="resume-one__single-item">
                                    <h5>Front End Development</h5>
                                    <p className="one">University of Visual Arts — 2018–2022</p>
                                    <p className="two">
                                        Emphasis on design theory, color psychology, branding, and layout
                                        composition.
                                    </p>
                                </li>
                                <li className="resume-one__single-item">
                                    <h5>UI/UX Designer</h5>
                                    <p className="one">Coursera – Google Career Certificates — 2023</p>
                                    <p className="two">
                                        Learned UX research, wireframing, prototyping, and usability testing with
                                        real projects.
                                    </p>
                                </li>
                            </ul>
                        </div>
                    </div>
                  
                </div>
            </div>
        </section>
    )
}