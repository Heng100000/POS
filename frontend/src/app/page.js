"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import DashboardView from "@/components/DashboardView";
import AdminPanel from "@/components/AdminPanel";
import RightPanel from "@/components/RightPanel";
import ProductsView from "@/components/ProductsView";
import CategoriesView from "@/components/CategoriesView";
import SubCategoriesView from "@/components/SubCategoriesView";
import BrandsView from "@/components/BrandsView";
import ScanBarcodeView from "@/components/ScanBarcodeView";
import ImportProductsView from "@/components/ImportProductsView";

export default function Home() {
  const [activeTab, setActiveTab] = useState("admin"); // Default to admin settings as requested
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Custom Dynamic Color Customizer States
  const [accentColor, setAccentColor] = useState("#5551ff"); // Default changed to premium Indigo
  const [customBgColor, setCustomBgColor] = useState("#181920"); // Default Dark Bg

  // Utility to convert hex to rgba
  const hexToRgba = (hex, alpha) => {
    let cleanHex = hex.replace("#", "");
    if (cleanHex.length === 3) {
      cleanHex = cleanHex.split("").map(c => c + c).join("");
    }
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Utility to calculate contrast text color (always white text on top of primary accent background)
  const getContrastText = (hexColor) => {
    return "#ffffff";
  };

  // Product Form Customization Config
  const [formConfig, setFormConfig] = useState({
    showUom: true,
    showExpiry: true,
    showWarranty: true,
    showSupplier: true
  });

  // Apply Theme & Custom Colors to Root element
  useEffect(() => {
    // 1. Apply Dark/Light mode styles
    if (isDarkMode) {
      document.documentElement.style.setProperty("--bg-primary", customBgColor || "#181920");
      document.documentElement.style.setProperty("--bg-secondary", "#21222d");
      document.documentElement.style.setProperty("--bg-tertiary", "#2b2d3d");
      document.documentElement.style.setProperty("--border-color", "#2e303f");
      document.documentElement.style.setProperty("--text-primary", "#ffffff");
      document.documentElement.style.setProperty("--text-secondary", "#a2a5b9");
      document.documentElement.style.setProperty("--text-muted", "#686a7d");
    } else {
      document.documentElement.style.setProperty("--bg-primary", customBgColor || "#f8fafc");
      document.documentElement.style.setProperty("--bg-secondary", "#ffffff");
      document.documentElement.style.setProperty("--bg-tertiary", "#f1f5f9");
      document.documentElement.style.setProperty("--border-color", "#e2e8f0");
      document.documentElement.style.setProperty("--text-primary", "#0f172a");
      document.documentElement.style.setProperty("--text-secondary", "#475569");
      document.documentElement.style.setProperty("--text-muted", "#94a3b8");
    }

    // 2. Apply Custom Accent Color
    document.documentElement.style.setProperty("--accent-primary", accentColor);
    document.documentElement.style.setProperty("--accent-primary-hover", accentColor);
    document.documentElement.style.setProperty("--accent-primary-glow", hexToRgba(accentColor, 0.15));
    document.documentElement.style.setProperty("--accent-text", getContrastText(accentColor));
  }, [isDarkMode, accentColor, customBgColor]);

  // Dynamic header titles based on selection
  const headerDetails = {
    dashboard: {
      title: "Dashboard",
      subtitle: "The database update process runs in the background"
    },
    admin: {
      title: "Settings",
      subtitle: "Manage shop profiles, bank configurations, and telegram bot connections"
    },
    scan: {
      title: "Scan Barcode",
      subtitle: "Quick Point of Sales product lookup and stock adjustments"
    },
    import: {
      title: "Import Products",
      subtitle: "Bulk upload product data using CSV or JSON spreadsheets"
    }
  };

  const activeHeader = headerDetails[activeTab] || {
    title: activeTab.charAt(0).toUpperCase() + activeTab.slice(1),
    subtitle: "Management Console"
  };

  const handleToggleTheme = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    setCustomBgColor(nextMode ? "#181920" : "#f8fafc");
  };

  return (
    <main className="app-container">
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <div className="main-content">
        {/* Top Header Bar conforming to Master POS specs */}
        <header className="header-bar">
          <div className="header-title">
            <h2>{activeHeader.title}</h2>
            <p>{activeHeader.subtitle}</p>
          </div>

          <div className="header-controls">
            {/* Theme Toggle Switch Slider */}
            <div className="theme-toggle-switch">
              {/* Sun icon */}
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ opacity: isDarkMode ? 0.4 : 1 }}>
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
              {/* Slider track */}
              <div 
                className={`theme-switch-slider-track ${isDarkMode ? "active" : ""}`}
                onClick={handleToggleTheme}
              >
                <div className="theme-switch-slider-thumb"></div>
              </div>
              {/* Moon icon */}
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" style={{ opacity: isDarkMode ? 1 : 0.4 }}>
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>

            {/* Language Globe icon */}
            <button className="header-icon-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>

            {/* Notifications Bell icon with badge */}
            <button className="header-icon-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="header-notification-badge">12</span>
            </button>

            {/* Messages Mail envelope icon */}
            <button className="header-icon-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </button>

            {/* Settings adjust sliders icon */}
            <button className="header-icon-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </button>

            {/* Profile Avatar Card displaying public/images/logo.png */}
            <button className="header-profile-card">
              <div className="header-profile-avatar-box">
                <img 
                  src="/logo.png" 
                  alt="User Avatar" 
                  className="header-profile-avatar-img"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='30' height='30' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='2'><path d='M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2'/><circle cx='12' cy='7' r='4'/></svg>";
                  }}
                />
              </div>
              <div className="header-profile-info">
                <span className="header-profile-name">Patricia Peter</span>
                <span className="header-profile-role">Super Admin</span>
              </div>
            </button>
          </div>
        </header>

        {/* Dashboard/Settings Grid Area (Main content panel + RightPanel) */}
        <div className={`dashboard-grid ${activeTab === "dashboard" ? "has-right-panel" : ""}`}>
          {/* Main content viewport */}
          {activeTab === "dashboard" && <DashboardView />}
          {activeTab === "products" && <ProductsView formConfig={formConfig} />}
          {activeTab === "categories" && <CategoriesView />}
          {activeTab === "subcategory" && <SubCategoriesView />}
          {activeTab === "brands" && <BrandsView />}
          {activeTab === "scan" && <ScanBarcodeView />}
          {activeTab === "import" && <ImportProductsView />}
          {activeTab === "admin" && (
            <AdminPanel 
              isDarkMode={isDarkMode}
              setIsDarkMode={setIsDarkMode}
              accentColor={accentColor}
              setAccentColor={setAccentColor}
              customBgColor={customBgColor}
              setCustomBgColor={setCustomBgColor}
              formConfig={formConfig}
              setFormConfig={setFormConfig}
            />
          )}
          {activeTab !== "dashboard" && activeTab !== "products" && activeTab !== "categories" && activeTab !== "subcategory" && activeTab !== "brands" && activeTab !== "scan" && activeTab !== "import" && activeTab !== "admin" && (
            <div className="card-panel" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px", color: "var(--text-muted)" }}>
              <h3>{activeHeader.title} Section Coming Soon</h3>
            </div>
          )}

          {/* Right Panel (Visa balance card, popular keywords, tags, messages list) - Only shown for Dashboard */}
          {activeTab === "dashboard" && <RightPanel />}
        </div>
      </div>
    </main>
  );
}
