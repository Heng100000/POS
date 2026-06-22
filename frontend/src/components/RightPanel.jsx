"use client";

import React from "react";
import "./RightPanel.css";

export default function RightPanel() {
  const popularSearches = [
    { name: "shoes", count: "4,612 times", percent: 85 },
    { name: "fashion", count: "4,209 times", percent: 78 },
    { name: "smart-watch", count: "3,692 times", percent: 68 },
    { name: "laptop", count: "3,234 times", percent: 60 },
    { name: "smartphone", count: "2,752 times", percent: 50 }
  ];

  const tags = ["#android", "#headphone", "#two", "#computer", "#sport"];

  const messages = [
    {
      id: 1,
      name: "Daniel Gallego",
      text: "Lorem ipsum dolor sit amet...",
      time: "12:45 PM",
      unreadCount: 3,
      avatarBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)"
    },
    {
      id: 2,
      name: "Olivia Wilson",
      text: "Lorem ipsum dolor sit amet...",
      time: "11:30 PM",
      unreadCount: 0,
      avatarBg: "linear-gradient(135deg, #ec4899, #be185d)"
    },
    {
      id: 3,
      name: "Pedro Fernandes",
      text: "Lorem ipsum dolor sit amet...",
      time: "11:28 PM",
      unreadCount: 6,
      avatarBg: "linear-gradient(135deg, #10b981, #047857)"
    },
    {
      id: 4,
      name: "Rachelle Beaudry",
      text: "Lorem ipsum dolor sit amet...",
      time: "11:18 PM",
      unreadCount: 1,
      avatarBg: "linear-gradient(135deg, #f59e0b, #b45309)"
    },
    {
      id: 5,
      name: "Richard Sanchez",
      text: "Lorem ipsum dolor sit amet...",
      time: "10:09 PM",
      unreadCount: 0,
      avatarBg: "linear-gradient(135deg, #8b5cf6, #6d28d9)"
    }
  ];

  return (
    <div className="right-panel">
      {/* Balance Card */}
      <div className="balance-card">
        <div className="balance-card-header">
          <span className="balance-card-label">Total Balance</span>
          <button className="balance-card-more">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="19" r="1" />
            </svg>
          </button>
        </div>
        <div className="balance-card-value">$65,778.48</div>
        <div className="balance-card-footer">
          <span className="balance-card-holder">Eren Yeager</span>
          <span className="balance-card-number">**** **** **** 5648</span>
        </div>
      </div>

      {/* Popular Search */}
      <div className="panel-section">
        <h3 className="panel-section-title">Popular Search</h3>
        <div className="popular-search-list">
          {popularSearches.map((search) => (
            <div key={search.name} className="search-progress-item">
              <div className="search-progress-header">
                <span className="search-progress-name">{search.name}</span>
                <span>{search.count}</span>
              </div>
              <div className="search-progress-bar-track">
                <div 
                  className="search-progress-bar-fill" 
                  style={{ width: `${search.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Tags */}
      <div className="panel-section">
        <h3 className="panel-section-title">Popular Tags</h3>
        <div className="popular-tags-grid">
          {tags.map((tag) => (
            <span key={tag} className="tag-badge">{tag}</span>
          ))}
        </div>
      </div>

      {/* Recent Messages */}
      <div className="panel-section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
          <h3 className="panel-section-title" style={{ marginBottom: 0 }}>Recent Messages</h3>
          <span style={{ fontSize: "0.7rem", color: "var(--accent-primary)", fontWeight: 700, cursor: "pointer" }}>View All</span>
        </div>
        <div className="recent-messages-list">
          {messages.map((msg) => (
            <div key={msg.id} className="message-item-row">
              <div className="msg-avatar" style={{ background: msg.avatarBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: "bold", color: "#fff" }}>
                {msg.name.charAt(0)}
              </div>
              <div className="msg-content-col">
                <div className="msg-user-header">
                  <span className="msg-username">{msg.name}</span>
                  <span className="msg-time">{msg.time}</span>
                </div>
                <div className="msg-text-brief">{msg.text}</div>
              </div>
              {msg.unreadCount > 0 ? (
                <span className="msg-badge active-badge">{msg.unreadCount}</span>
              ) : (
                <span className="msg-badge">0</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
