"use client";

import React from "react";
import "./DashboardView.css";

export default function DashboardView() {
  const stats = [
    {
      id: "earnings",
      label: "Earnings",
      value: "$12,234.99",
      subText: "+15%",
      isPositive: true,
      strokeDasharray: "75, 100", // 75%
      fillClass: "donut-fill"
    },
    {
      id: "sales",
      label: "Number of Sales",
      value: "3,847",
      subText: "-4.5%",
      isPositive: false,
      strokeDasharray: "40, 100", // 40%
      fillClass: "donut-fill-purple"
    },
    {
      id: "views",
      label: "Product Views",
      value: "128,756",
      subText: "+5%",
      isPositive: true,
      strokeDasharray: "60, 100", // 60%
      fillClass: "donut-fill"
    }
  ];

  const chartData = [
    { month: "January", completed: 80, pending: 45 },
    { month: "February", completed: 50, pending: 52 },
    { month: "March", completed: 70, pending: 48 },
    { month: "April", completed: 60, pending: 35 },
    { month: "May", completed: 78, pending: 42 },
    { month: "June", completed: 90, pending: 65 },
    { month: "July", completed: 88, pending: 50 },
    { month: "August", completed: 68, pending: 40 },
    { month: "September", completed: 95, pending: 70 },
    { month: "October", completed: 75, pending: 55 },
    { month: "November", completed: 85, pending: 68 },
    { month: "December", completed: 92, pending: 75 }
  ];

  const transactions = [
    {
      id: 1,
      product: "Mouse Blue Pro",
      category: "Accessories",
      transId: "TR-001-123456",
      date: "Dec 12, 2023",
      amount: "$145",
      status: "Completed"
    },
    {
      id: 2,
      product: "SmartPhone Pro",
      category: "Mobile Phone",
      transId: "TR-002-123456",
      date: "Dec 10, 2023",
      amount: "$942",
      status: "Canceled"
    },
    {
      id: 3,
      product: "Black Headphone",
      category: "Audio",
      transId: "TR-003-123456",
      date: "Dec 8, 2023",
      amount: "$285",
      status: "Pending"
    },
    {
      id: 4,
      product: "Japanese Jacket",
      category: "Clothes",
      transId: "TR-004-123456",
      date: "Dec 7, 2023",
      amount: "$159",
      status: "Completed"
    },
    {
      id: 5,
      product: "USB Flashdisk 16GB",
      category: "Accessories",
      transId: "TR-002-123456",
      date: "Dec 6, 2023",
      amount: "$75",
      status: "Completed"
    }
  ];

  return (
    <div className="dashboard-main animate-fade-in">
      {/* Stats Summary cards */}
      <div className="stats-summary-row">
        {stats.map((stat) => (
          <div key={stat.id} className="stat-donut-card">
            <div className="stat-donut-info">
              <span className="stat-donut-label">{stat.label}</span>
              <span className="stat-donut-value">{stat.value}</span>
              <span className={`stat-donut-sub ${stat.isPositive ? "sub-up" : "sub-down"}`}>
                {stat.isPositive ? "▲" : "▼"} {stat.subText}
              </span>
            </div>
            <div className="stat-donut-chart">
              <svg className="donut-svg" viewBox="0 0 36 36">
                <path
                  className="donut-track"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className={`donut-fill ${stat.fillClass}`}
                  strokeDasharray={stat.strokeDasharray}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      {/* Purchase Activity Chart Card */}
      <div className="card-panel">
        <div className="chart-header-row">
          <h3 className="chart-header-title">Purchase Activity</h3>
          <div className="chart-header-legends">
            <div className="legend-indicator">
              <span className="legend-dot legend-purple"></span>
              <span>Completed</span>
            </div>
            <div className="legend-indicator">
              <span className="legend-dot legend-lime"></span>
              <span>Pending</span>
            </div>
            <select className="chart-year-select" readOnly>
              <option value="2023">2023</option>
            </select>
          </div>
        </div>

        {/* Dynamic SVG/CSS Bar Chart representing double bars */}
        <div className="bar-chart-container">
          {chartData.map((item) => (
            <div key={item.month} className="chart-bar-group">
              <div className="chart-bars">
                {/* Completed (Purple Bar) */}
                <div 
                  className="bar-completed" 
                  style={{ height: `${item.completed}%` }}
                ></div>
                {/* Pending (Lime Bar) */}
                <div 
                  className="bar-pending" 
                  style={{ height: `${item.pending}%` }}
                ></div>
              </div>
              <span className="chart-bar-label">
                {item.month.substring(0, 3)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Transactions Table Card */}
      <div className="card-panel">
        <div className="table-header-row">
          <h3 className="table-header-title">Latest Transactions</h3>
          <div className="table-actions">
            <button className="table-action-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="23 4 23 10 17 10" />
                <polyline points="1 20 1 14 7 14" />
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
            </button>
            <button className="table-action-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </button>
            <button className="table-action-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="transactions-table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th style={{ width: "40px" }}><input type="checkbox" readOnly /></th>
                <th>Product</th>
                <th>Transaction ID</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tr) => (
                <tr key={tr.id}>
                  <td><input type="checkbox" defaultChecked={tr.id === 1} readOnly /></td>
                  <td className="product-cell">
                    <div className="product-img-box">
                      {tr.product.charAt(0)}
                    </div>
                    <div className="product-details">
                      <span className="product-name-txt">{tr.product}</span>
                      <span className="product-cat-txt">{tr.category}</span>
                    </div>
                  </td>
                  <td className="trans-id-txt">{tr.transId}</td>
                  <td className="trans-date-txt">{tr.date}</td>
                  <td className="trans-amount-txt">{tr.amount}</td>
                  <td>
                    <span 
                      className={`status-badge ${
                        tr.status === "Completed" 
                          ? "status-completed" 
                          : tr.status === "Canceled" 
                          ? "status-canceled" 
                          : "status-pending"
                      }`}
                    >
                      {tr.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="table-pagination-row">
          <span>Showing 1-5 from 100 data</span>
          <ul className="pagination-controls">
            <li><button className="page-btn active">1</button></li>
            <li><button className="page-btn">2</button></li>
            <li><button className="page-btn">3</button></li>
            <li><button className="page-btn">4</button></li>
            <li><button className="page-btn">5</button></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
