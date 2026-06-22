"use client";

import React from "react";
import "./ThemeCustomizer.css";

export default function ThemeCustomizer({
  isDarkMode,
  setIsDarkMode,
  accentColor,
  setAccentColor,
  customBgColor,
  setCustomBgColor
}) {
  const accentPresets = [
    "#5551ff", // Indigo
    "#10b981", // Emerald
    "#0ea5e9", // Sky Blue
    "#a855f7", // Purple
    "#f97316", // Orange
    "#c2ff38"  // Lime Green
  ];

  const handleModeChange = (mode) => {
    const isDark = mode === "dark";
    setIsDarkMode(isDark);
    
    // Set default backgrounds corresponding to mode
    if (isDark) {
      setCustomBgColor("#181920");
    } else {
      setCustomBgColor("#f8fafc");
    }
  };

  return (
    <div className="theme-customizer-card">
      <div className="card-header-icon">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12a4 4 0 0 1-4 4zm0 0h12a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 0 1 2.828 0l2.829 2.829a2 2 0 0 1 0 2.828l-8.486 8.485M7 17h.01" />
        </svg>
        <h3>Theme Customizer</h3>
      </div>

      <div className="theme-options-row">
        {/* Dark/Light mode toggle */}
        <div className="form-group">
          <label>Display Mode</label>
          <div className="theme-mode-selection">
            <button
              type="button"
              className={`theme-mode-btn ${isDarkMode ? "active" : ""}`}
              onClick={() => handleModeChange("dark")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              <span>Dark Mode</span>
            </button>
            
            <button
              type="button"
              className={`theme-mode-btn ${!isDarkMode ? "active" : ""}`}
              onClick={() => handleModeChange("light")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
              </svg>
              <span>Light Mode</span>
            </button>
          </div>
        </div>

        {/* Accent Color Presets */}
        <div className="form-group color-presets-wrapper">
          <label>Highlight Accent Color</label>
          <div className="color-presets-row">
            {accentPresets.map((color) => (
              <div
                key={color}
                className={`color-preset-circle ${accentColor === color ? "active" : ""}`}
                style={{ backgroundColor: color, color: color }}
                onClick={() => setAccentColor(color)}
              ></div>
            ))}
          </div>
        </div>

        {/* Custom Color Pickers */}
        <div className="custom-pickers-row">
          {/* Custom Accent picker */}
          <div className="picker-control-group">
            <div className="picker-label-info">
              <span>Custom Accent</span>
              <label>Choose color</label>
            </div>
            <input
              type="color"
              className="color-input-styled"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
            />
          </div>

          {/* Custom Background picker */}
          <div className="picker-control-group">
            <div className="picker-label-info">
              <span>Background</span>
              <label>Choose base</label>
            </div>
            <input
              type="color"
              className="color-input-styled"
              value={customBgColor}
              onChange={(e) => setCustomBgColor(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
