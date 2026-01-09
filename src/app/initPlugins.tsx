"use client";
import { useEffect } from "react";
import $ from "jquery";

export default function InitPlugins() {
  useEffect(() => {
    // expose jQuery globalement pour tous les plugins
    window.$ = window.jQuery = $;

    // Exemple : init des plugins après DOM ready
    $(document).ready(() => {
      // WOW.js
      if (window.WOW) new window.WOW().init();

      // AOS
      if (window.AOS) window.AOS.init();

      // Swiper
      if (window.Swiper) new window.Swiper(".swiper-container", { loop: true });

      // Jarallax
      if (window.jarallax) window.jarallax(document.querySelectorAll('.jarallax'));

      // Owl Carousel
      if ($.fn.owlCarousel) $(".owl-carousel").owlCarousel();
    });
  }, []);

  return null;
}
