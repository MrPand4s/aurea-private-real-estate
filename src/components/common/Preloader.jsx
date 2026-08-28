import React, { useState, useEffect } from "react";
import "./Preloader.css";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Show for 900ms, then fade out in 350ms
    const timer = setTimeout(() => {
      setFading(true);
    }, 850);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 1250);

    return () => {
      clearTimeout(timer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`aurea-preloader ${fading ? "fade-out" : ""}`}>
      <div className="preloader-content">
        <span className="preloader-brand">AUREA</span>
        <div className="preloader-line"></div>
        <span className="preloader-signature">PRIVATE REAL ESTATE</span>
      </div>
    </div>
  );
}
