"use client";

import React, { useState } from "react";
import ThemeCustomizer from "./ThemeCustomizer";
import "./AdminPanel.css";

export default function AdminPanel({
  isDarkMode,
  setIsDarkMode,
  accentColor,
  setAccentColor,
  customBgColor,
  setCustomBgColor,
  formConfig = { showUom: true, showExpiry: true, showWarranty: true, showSupplier: true },
  setFormConfig
}) {
  const [profile, setProfile] = useState({
    name: "Lucky Mart",
    phone: "023 888 999",
    address: "ផ្លូវព្រះសីហនុ, ភ្នំពេញ"
  });

  const [bank, setBank] = useState({
    bankName: "HENG CHANDARA (LUCKY MART)",
    bankAccount: "000111222",
    merchantId: "luckymart_aba"
  });

  const [telegram, setTelegram] = useState({
    botToken: "123456789:ABC-lucky-mart-token",
    groupChatId: "-100200300400",
    adminChatId: "987654321"
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleBankChange = (e) => {
    const { name, value } = e.target;
    setBank((prev) => ({ ...prev, [name]: value }));
  };

  const handleTelegramChange = (e) => {
    const { name, value } = e.target;
    setTelegram((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaved(true);

    console.log("Saving configurations:", { profile, bank, telegram });

    // Reset notification after 3 seconds
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <div className="admin-panel-container animate-fade-in">
      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        
        <div className="admin-grid">
          
          {/* Shop Profile Card */}
          <div className="admin-card">
            <div className="card-header-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1-1v5" />
              </svg>
              <h3>Shop Profile</h3>
            </div>

            <div className="form-group">
              <label>Shop Name</label>
              <input
                type="text"
                name="name"
                required
                className="input-field"
                value={profile.name}
                onChange={handleProfileChange}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="text"
                name="phone"
                required
                className="input-field"
                value={profile.phone}
                onChange={handleProfileChange}
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                rows="3"
                className="input-field"
                value={profile.address}
                onChange={handleProfileChange}
                style={{ resize: "none", fontFamily: "inherit" }}
              />
            </div>
          </div>

          {/* Theme Customizer Card */}
          <ThemeCustomizer
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
            customBgColor={customBgColor}
            setCustomBgColor={setCustomBgColor}
          />

          {/* Payment QR Settings */}
          <div className="admin-card">
            <div className="card-header-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M21 7.5H3M21 12H3M21 16.5H3" />
              </svg>
              <h3>Payment Gateway</h3>
            </div>

            <div className="form-group">
              <label>Account Name</label>
              <input
                type="text"
                name="bankName"
                required
                className="input-field"
                value={bank.bankName}
                onChange={handleBankChange}
              />
              <span className="form-group-description">Upper-case Bank Account Name (e.g. HENG CHANDARA)</span>
            </div>

            <div className="form-group">
              <label>Account Number</label>
              <input
                type="text"
                name="bankAccount"
                required
                className="input-field"
                value={bank.bankAccount}
                onChange={handleBankChange}
              />
              <span className="form-group-description">ABA or Bakong account number for payments</span>
            </div>

            <div className="form-group">
              <label>Merchant ID</label>
              <input
                type="text"
                name="merchantId"
                required
                className="input-field"
                value={bank.merchantId}
                onChange={handleBankChange}
                style={{ fontFamily: "var(--font-geist-mono), monospace" }}
              />
              <span className="form-group-description">ABA or Bakong Merchant ID for KHQR string</span>
            </div>
          </div>

          {/* Product Form Customization Card */}
          <div className="admin-card">
            <div className="card-header-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-5m-1.414-9.414a2 2 0 1 1 2.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <h3>Inventory Form Customization</h3>
            </div>
            
            <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "-0.5rem" }}>
              Toggle which fields are visible on the product creation and editing form.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "0.5rem" }}>
              {/* Toggle UOM */}
              <div className="switch-group">
                <span className="switch-label">Unit of Measure (UOM)</span>
                <div 
                  className={`switch-track ${formConfig.showUom ? "active" : ""}`}
                  onClick={() => setFormConfig(prev => ({ ...prev, showUom: !prev.showUom }))}
                >
                  <div className="switch-thumb"></div>
                </div>
              </div>

              {/* Toggle Supplier */}
              <div className="switch-group">
                <span className="switch-label">Supplier & Vendor Info</span>
                <div 
                  className={`switch-track ${formConfig.showSupplier ? "active" : ""}`}
                  onClick={() => setFormConfig(prev => ({ ...prev, showSupplier: !prev.showSupplier }))}
                >
                  <div className="switch-thumb"></div>
                </div>
              </div>

              {/* Toggle Expiry */}
              <div className="switch-group">
                <span className="switch-label">Expiry & Batch Tracking</span>
                <div 
                  className={`switch-track ${formConfig.showExpiry ? "active" : ""}`}
                  onClick={() => setFormConfig(prev => ({ ...prev, showExpiry: !prev.showExpiry }))}
                >
                  <div className="switch-thumb"></div>
                </div>
              </div>

              {/* Toggle Warranty */}
              <div className="switch-group">
                <span className="switch-label">Warranty & Serial Info</span>
                <div 
                  className={`switch-track ${formConfig.showWarranty ? "active" : ""}`}
                  onClick={() => setFormConfig(prev => ({ ...prev, showWarranty: !prev.showWarranty }))}
                >
                  <div className="switch-thumb"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Telegram Settings Card */}
          <div className="admin-card" style={{ gridColumn: "span 2" }}>
            <div className="card-header-icon">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h3>Telegram Automation API Settings</h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div className="form-group" style={{ gridColumn: "span 2" }}>
                <label>Telegram Bot API Token</label>
                <input
                  type="text"
                  name="botToken"
                  required
                  className="input-field"
                  value={telegram.botToken}
                  onChange={handleTelegramChange}
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                />
                <span className="form-group-description">Token from @BotFather for Webhook Notification</span>
              </div>

              <div className="form-group">
                <label>Telegram Group Chat ID</label>
                <input
                  type="text"
                  name="groupChatId"
                  required
                  className="input-field"
                  value={telegram.groupChatId}
                  onChange={handleTelegramChange}
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                />
                <span className="form-group-description">Telegram group chat ID for sale notifies (e.g. -100xxxxxxxxxx)</span>
              </div>

              <div className="form-group">
                <label>Telegram Admin User ID</label>
                <input
                  type="text"
                  name="adminChatId"
                  required
                  className="input-field"
                  value={telegram.adminChatId}
                  onChange={handleTelegramChange}
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                />
                <span className="form-group-description">Your private user Telegram ID for stock alarms</span>
              </div>
            </div>
          </div>

        </div>

        {/* Action Button and Success indicators */}
        <div className="admin-actions-bar">
          {isSaved && (
            <div className="save-success-indicator">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: "16px", height: "16px" }}>
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Saved configurations successfully!</span>
            </div>
          )}
          <button type="submit" className="btn-primary" style={{ padding: "0.65rem 1.5rem" }}>
            Save Configurations
          </button>
        </div>
      </form>
    </div>
  );
}
