"use client";

import { useEffect } from "react";
import "../../assets/images/resources/banner-v1-1.png";
// Si tu utilises AOS ou WOW.js, importe ici
// import AOS from "aos";
// import "aos/dist/aos.css";

export default function Hero() {
  useEffect(() => {
    // Exemple d'initialisation AOS ou WOW
    // AOS.init({ duration: 1000 });
    // new WOW().init();

    // Si tu as Swiper ou Jarallax, init ici
  }, []);

  return (
    <section className="banner-one">
      <div className="banner-one__shape"></div>

      <div
        className="banner-one__bg1"
        style={{ backgroundImage: `url('/assets/images/pattern/banner-one-bg-pattern.jpg')` }}
      ></div>

      <div className="container">
        <div className="banner-one__inner">
          <div className="banner-one__content wow fadeInLeft" data-wow-delay="100ms">
            <div className="banner-one__content-sub-title">
              <h4>My Digital Space</h4>
            </div>
            <div className="banner-one__content-title">
              <h2>
                <span>Alex Rivera</span>
                <br />
                Full Stack Developer
              </h2>
            </div>
            <div className="banner-one__content-text">
              <p>
                A passionate Web Developer crafting modern and responsive websites.
                I turn ideas into interactive digital experiences.
              </p>
            </div>
            <ul className="banner-one__content-list list-unstyled">
              <li>
                <span>Phone :</span>
                <p>
                  <a href="tel:009211085413">+00 (92110) 85413</a>
                </p>
              </li>
              <li>
                <span>Email :</span>
                <p>
                  <a href="mailto:Alex.patel@creative.com">Alex.patel@creative.com</a>
                </p>
              </li>
              <li className="last">
                <span>Address :</span>
                <p>house number, street, and city</p>
              </li>
            </ul>
            <div className="banner-one__content-btn">
              <a href="/contact" className="thm-btn">
                <span>Hire Me</span>
                <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="banner-one__img">
        <div className="banner-one__img-shape"></div>
        <div
          className="banner-one__img-bg"
          style={{ backgroundImage: `url('/assets/images/pattern/banner-one-bg-pattern-right.jpg')` }}
        ></div>
        <div
          className="banner-one__img-inner wow slideInRight"
          data-wow-delay="100ms"
          data-wow-duration="2500ms"
        >
          <img src="/assets/images/resources/banner-v1-1.png" alt="Image" />
          
        </div>
        <div
          className="banner-one__shape-one"
          style={{ backgroundImage: `url('/assets/images/shapes/banner-one-shape-1.gif')` }}
        ></div>
      </div>

      <ul className="banner-one__social list-unstyled">
        <li>
          <a href="#"><i className="icon-facebook-app-symbol"></i></a>
        </li>
        <li>
          <a href="#"><i className="icon-twitter"></i></a>
        </li>
        <li>
          <a href="#"><i className="icon-instagram"></i></a>
        </li>
        <li>
          <a href="#"><i className="icon-pinterest"></i></a>
        </li>
      </ul>
    </section>
  );
}

