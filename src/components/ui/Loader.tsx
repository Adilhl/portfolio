"use client";
import { useEffect, useState } from "react";
import styles from "./Loader.module.css"; // CSS séparé pour le loader

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => {
      // petit delay pour animation fade-out
      setTimeout(() => setLoading(false), 500);
    };

    if (document.readyState === "complete") {
      handleLoad();
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  // Si loading = false, on ne rend plus le loader
  return (
    <div
      className={`${styles.loader} js-preloader ${!loading ? styles.hidden : ""}`}
    >
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
}
