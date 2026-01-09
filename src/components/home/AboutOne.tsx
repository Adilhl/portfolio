"use client";

export default function AboutOne() {
  return (
    <section className="about-one">
      <div className="about-one__shape"></div>
      <div className="about-one__shape2"></div>

      <div className="container">
        <div className="row">
          <div
            className="col-xl-3 col-lg-6 col-md-6 wow fadeInLeft"
            data-wow-delay="100ms"
          >
            <div className="about-one__img1">
              <div className="about-one__img1-inner">
                <img
                  src="assets/images/resources/about-v1-1.jpg"
                  alt="Image"
                />
              </div>
              <div className="about-one__img1-content">
                <div className="about-one__img1-content-count">
                  <h2 className="odometer" data-count="99">
                    00
                  </h2>
                  <span>+</span>
                </div>
                <h3>
                  Our Happy <br />
                  Clients
                </h3>
              </div>
            </div>
          </div>

          <div
            className="col-xl-3 col-lg-6 col-md-6 wow fadeInRight"
            data-wow-delay="100ms"
          >
            <div className="about-one__img2">
              <div className="about-one__img2-content">
                <div className="about-one__img2-content-count">
                  <h2 className="odometer" data-count="15">
                    00
                  </h2>
                  <span>k</span>
                </div>
                <h3>
                  Project <br />
                  Completed
                </h3>
              </div>
              <div className="about-one__img2-inner">
                <img
                  src="assets/images/resources/about-v1-2.jpg"
                  alt="Image"
                />
              </div>
            </div>
          </div>

          <div className="col-xl-6 col-lg-12">
            <div className="about-one__content">
              <div className="section-title">
                <div className="section-title__tagline">
                  <p>About Us</p>
                  <div className="line2"></div>
                </div>
                <h2 className="section-title__title">Who Am I ?</h2>
              </div>

              <div className="about-one__content-title">
                <h5>
                  I’m [Your Name], a creative web developer driven by design and
                  inspired by technology. I specialize in building modern,
                  responsive, and engaging digital experiences that tell stories
                  and connect with people.
                </h5>
              </div>

              <div className="about-one__content-text">
                <ul>
                  <li>
                    <span>Name</span>: Alex Rivera
                  </li>
                  <li>
                    <span>Date of birth</span>: November 28, 1989
                  </li>
                  <li>
                    <span>Address:</span>: San Francisco CA 97987 USA
                  </li>
                  <li>
                    <span>Zip code</span>: 14000
                  </li>
                  <li>
                    <span>Email</span>:
                    <a href="mailto:maya.patel@creative.com">
                      {" "}
                      maya.patel@creative.com
                    </a>
                  </li>
                  <li>
                    <span>Phone</span>:{" "}
                    <a href="tel:009211085413">+00 (92110) 85413</a>
                  </li>
                  <li>
                    <span>Language</span>: English, Germanic
                  </li>
                  <li>
                    <span>Freelance</span>: Available
                  </li>
                </ul>
              </div>

              <div className="about-one__content-btn">
                <a href="about.html" className="thm-btn">
                  <span>Download Cv</span>
                  <i className="fas fa-arrow-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
