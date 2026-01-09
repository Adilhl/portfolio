// src/components/layout/Header.tsx

import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="main-header">
      <nav className="main-menu">
        <div className="main-menu__wrapper">
          <div className="container">
            <div className="main-menu__wrapper-inner">
              
              {/* LEFT */}
              <div className="main-header__left">
                <div className="main-menu__logo-style1">
                  <Link href="/">
                    <Image
                      src="/assets/images/resources/logo-1.png"
                      alt="Logo"
                      width={150}
                      height={40}
                    />
                  </Link>
                </div>
              </div>

              {/* MIDDLE */}
              <div className="main-header__middle">
                <div className="main-menu__main-menu-box">
                  <a href="#" className="mobile-nav__toggler">
                    <i className="fa fa-bars"></i>
                  </a>

                  <ul className="main-menu__list">
                    <li className="dropdown">
                      <a href="#">Home</a>
                      <ul>
                        <li className="dropdown">
                          <a href="#">Multi Page</a>
                          <ul>
                            <li>
                              <Link href="/">Home Dark</Link>
                            </li>
                            <li>
                              <Link href="/index-light">Home Light</Link>
                            </li>
                          </ul>
                        </li>
                        <li className="dropdown">
                          <a href="#">One Page</a>
                          <ul>
                            <li>
                              <Link href="/index-one-page">Home Dark</Link>
                            </li>
                            <li>
                              <Link href="/index-one-page-light">Home Light</Link>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </li>

                    <li>
                      <Link href="/about">About</Link>
                    </li>

                    <li className="dropdown">
                      <a href="#">Pages</a>
                      <ul>
                        <li>
                          <Link href="/projects">Projects</Link>
                        </li>
                        <li>
                          <Link href="/projects/details">Project Details</Link>
                        </li>
                      </ul>
                    </li>

                    <li className="dropdown">
                      <a href="#">Services</a>
                      <ul>
                        <li>
                          <Link href="/services">Services</Link>
                        </li>
                        <li>
                          <Link href="/services/details">Service Details</Link>
                        </li>
                      </ul>
                    </li>

                    <li className="dropdown">
                      <a href="#">Blog</a>
                      <ul>
                        <li>
                          <Link href="/blog">Blog</Link>
                        </li>
                        <li>
                          <Link href="/blog/details">Blog Details</Link>
                        </li>
                      </ul>
                    </li>

                    <li>
                      <Link href="/contact">Contact</Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* RIGHT */}
              <div className="main-header__right">
                <div className="main-menu__search-style1">
                  <a
                    href="#"
                    className="searcher-toggler-box icon-search-interface-symbol"
                  ></a>
                </div>

                <div className="main-menu__nav-sidebar-icon">
                  <a className="navSidebar-button" href="#">
                    <i className="icon-text"></i>
                  </a>
                </div>

                <div className="main-menu__btn-style1">
                  <Link href="/about" className="thm-btn">
                    <span> Let’s Start</span>
                    <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
// src/app/layout.tsx