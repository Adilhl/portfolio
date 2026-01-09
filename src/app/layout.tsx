// src/app/layout.tsx
import type { Metadata } from "next";
import "@/app/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FooterScripts from "./footerScripts";
import InitPlugins from "./initPlugins";
import Loader from "@/components/ui/Loader";

export const metadata: Metadata = {
  title: "Adil – Développeur Web & WordPress",
  description: "Portfolio professionnel – Développement WordPress, Next.js et solutions sur mesure",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning={true}>
      <body className="custom-cursor">
         <div className="custom-cursor__cursor"></div>
        <div className="custom-cursor__cursor-two"></div>
           
<Loader />
            <div className="chat-icon"><button type="button" className="chat-toggler"><i 
            className="fa fa-comment"></i></button></div>

    <div id="chat-popup" className="chat-popup">
        <div className="popup-inner">
            <div className="close-chat"><i className="fa fa-times"></i></div>
            <div className="chat-form">
                <p>Please fill out the form below and we will get back to you as soon as possible.</p>
                <form action="assets/inc/sendemail.php" method="POST" className="contact-form-validated">
                    <div className="form-group">
                        <input type="text" name="name" placeholder="Your Name" required />
                    </div>
                    <div className="form-group">
                        <input type="email" name="email" placeholder="Your Email" required />
                    </div>
                    <div className="form-group">
                        <textarea name="message" placeholder="Your Text" required></textarea>
                    </div>
                    <div className="form-group message-btn">
                        <button type="submit" className="thm-btn">
                            <span>Submit Now</span>
                            <i className="fas fa-arrow-right"></i>
                        </button>
                    </div>
                    <div className="result"></div>
                </form>
            </div>
        </div>
    </div>
        <div 
        className="xs-sidebar-group info-group info-sidebar">
        <div 
        className="xs-overlay xs-bg-black"></div>
        <div 
        className="xs-sidebar-widget">
            <div 
            className="sidebar-widget-container">
                <div 
                className="widget-heading">
                    <a href="#" 
                    className="close-side-widget">X</a>
                </div>
                <div 
                className="sidebar-textwidget">
                    <div 
                    className="sidebar-info-contents">
                        <div 
                        className="content-inner">
                            <div 
                            className="logo">
                                <a href="index.html"><img src="assets/images/resources/logo-2.png" alt="" /></a>
                            </div>
                            <div 
                            className="content-box">
                                <h4>About Us</h4>
                                <div 
                                className="inner-text">
                                    <p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has
                                        roots in a piece of classical Latin literature from 45 BC, making it over
                                        2000 years old.
                                    </p>
                                </div>
                            </div>

                            <div 
                            className="form-inner">
                                <h4>Get a free quote</h4>
                                <form action="assets/inc/sendemail.php" method="POST" 
                                className="contact-form-validated">
                                    <div 
                                    className="form-group">
                                        <input type="text" name="name" placeholder="Name" required />
                                    </div>
                                    <div 
                                    className="form-group">
                                        <input type="email" name="email" placeholder="Email" required />
                                    </div>
                                    <div 
                                    className="form-group">
                                        <textarea name="message" placeholder="Message..." required ></textarea>
                                    </div>
                                    <div 
                                    className="form-group message-btn">
                                        <button 
                                        className="thm-btn" data-text="Submit Now" type="submit"
                                            data-loading-text="Please wait...">
                                            <span>Submit Now</span>
                                            <i 
                                            className="fas fa-arrow-right"></i>
                                        </button>
                                    </div>
                                    <div 
                                    className="result"></div>
                                </form>
                            </div>

                            <div 
                            className="sidebar-contact-info">
                                <h4>Contact Info</h4>
                                <ul 
                                className="list-unstyled">
                                    <li>
                                        <span 
                                        className="icon-location"></span> 88 broklyn street, New York
                                    </li>
                                    <li>
                                        <span 
                                        className="icon-call"></span>
                                        <a href="tel:123456789">+1 555-9990-153</a>
                                    </li>
                                    <li>
                                        <span 
                                        className="icon-envelope"></span>
                                        <a href="mailto:info@example.com">info@example.com</a>
                                    </li>
                                </ul>
                            </div>
                            <div 
                            className="thm-social-link1">
                                <ul 
                                className="social-box list-unstyled">
                                    <li>
                                        <a href="#"><i 
                                        className="icon-facebook-app-symbol" aria-hidden="true"></i></a>
                                    </li>
                                    <li>
                                        <a href="#"><i 
                                        className="icon-twitter" aria-hidden="true"></i></a>
                                    </li>
                                    <li>
                                        <a href="#"><i 
                                        className="icon-linkedin" aria-hidden="true"></i></a>
                                    </li>
                                    <li>
                                        <a href="#"><i 
                                        className="icon-pinterest" aria-hidden="true"></i></a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div className="page-wrapper">  
        <Header />
        {children}
        <Footer />
        <FooterScripts />
        <InitPlugins />
    </div>
      </body>
    </html>
  );
}
