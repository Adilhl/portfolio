// layout.tsx ou component client
"use client"; // obligatoire si tu utilises window / DOM
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import * as bootstrap from "bootstrap";

export default function BootstrapInit({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // exemple : activer un tooltip
    const tooltipTriggerList = Array.from(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    tooltipTriggerList.map(
      (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
    );
  }, []);

  return <>{children}</>;
}
