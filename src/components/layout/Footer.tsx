// src/components/layout/Footer.tsx
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div
        className="site-footer__pattren"
        style={{ backgroundImage: "url(/assets/images/backgrounds/site-footer-pattren1.jpg)" }}
      ></div>
      <div className="site-footer__shape"></div>
      <div className="site-footer__shape-2"></div>

      <div className="container">
        <div className="site-footer__content text-center">
          <div
            className="site-footer__shpae-3"
            style={{ backgroundImage: "url(/assets/images/shapes/site-footer-shape-3.gif)" }}
          ></div>

          {/* Logo */}
          <div className="site-footer__logo">
            <div className="site-footer__logo-shape"></div>
            <Link href="/">
              <Image
                src="/assets/images/resources/logo-1.png"
                alt="Logo"
                width={150}
                height={40}
              />
            </Link>
            <div className="site-footer__logo-shape"></div>
          </div>

          {/* Contact Info */}
          <div className="site-footer__contact">
            <ul className="list-unstyled">
              <li>
                <div className="icon">
                  <i className="icon-envelope"></i>
                </div>
                <div className="text">
                  <p>Send your message to my inbox.</p>
                  <h4>
                    <a className="bdr" href="mailto:alexrivera@creative.com">
                      alexrivera@creative.com
                    </a>
                  </h4>
                </div>
              </li>
              <li>
                <div className="icon">
                  <i className="icon-call"></i>
                </div>
                <div className="text">
                  <p>Let’s talk !</p>
                  <h4>
                    Free
                    <a href="tel:00(92110)85413"> +00 (92110) 85413</a>
                  </h4>
                </div>
              </li>
            </ul>
          </div>

          {/* Bottom Menu */}
          <div className="site-footer__bottom">
            <div className="site-footer__copyright">
              <p>
                © 2025 Portfolio of <Link href="/">"MyStory"</Link> — All rights
                reserved.
              </p>
            </div>
            <div className="site-footer__menu">
              <ul className="list-unstyled">
                <li><a href="#">Terms & Condition</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
