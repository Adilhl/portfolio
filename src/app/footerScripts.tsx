"use client";
import Script from "next/script";

export default function FooterScripts() {
  return (
    <>
    <Script id="jquery-global" strategy="beforeInteractive">
  {`
    window.$ = window.jQuery = require('jquery');
  `}
</Script>

      <Script src="/assets/js/jquery-latest.js" strategy="beforeInteractive" />
      <Script src="/assets/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />
      <Script src="/assets/js/jarallax.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.appear.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/swiper.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.validate.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/odometer.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/wow.js" strategy="afterInteractive" />
      <Script src="/assets/js/isotope.js" strategy="afterInteractive" />
      <Script src="/assets/js/owl.carousel.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery-ui.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery.nice-select.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/marquee.min.js" strategy="afterInteractive" />
      <Script src="/assets/js/jquery-sidebar-content.js" strategy="afterInteractive" />
      <Script src="/assets/js/aos.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap/gsap.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap/ScrollTrigger.js" strategy="afterInteractive" />
      <Script src="/assets/js/gsap/SplitText.js" strategy="afterInteractive" />
      <Script src="/assets/js/lenis.min.js" strategy="afterInteractive" />
    </>
  );
}
