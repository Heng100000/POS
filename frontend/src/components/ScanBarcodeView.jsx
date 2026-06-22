"use client";

import React, { useState } from "react";
import "./ScanBarcodeView.css";

export default function ScanBarcodeView() {
  // Mock products POS database for scanning lookup
  const productsDatabase = [
    { name: "Rolex Submariner", sku: "RLX-4920", category: "Watch", brand: "Rolex", price: 12500.0, qty: 15, barcode: "123456789012", location: "Vault A", status: "In Stock" },
    { name: "Nike Air Max 90", sku: "NKE-8392", category: "Shoes", brand: "Nike", price: 150.0, qty: 42, barcode: "987654321098", location: "Row 3 Shelf B", status: "In Stock" },
    { name: "MacBook Pro M3", sku: "APP-9021", category: "Laptop", brand: "Apple", price: 2499.0, qty: 5, barcode: "112233445566", location: "Row 1 Shelf A", status: "Low Stock" },
    { name: "iPhone 15 Pro Max", sku: "APP-1520", category: "Smartphone", brand: "Apple", price: 1199.0, qty: 28, barcode: "223344556677", location: "Row 1 Shelf B", status: "In Stock" },
    { name: "Sony WH-1000XM5", sku: "SNY-5021", category: "Headphone", brand: "Sony", price: 399.0, qty: 0, barcode: "334455667788", location: "Row 2 Shelf C", status: "Out of Stock" }
  ];

  // States
  const [barcodeInput, setBarcodeInput] = useState("");
  const [scannedProduct, setScannedProduct] = useState(null);
  const [scanError, setScanError] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [beepTrigger, setBeepTrigger] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  
  // History log list
  const [recentScans, setRecentScans] = useState([
    { id: 1, time: "17:10:42", barcode: "123456789012", productName: "Rolex Submariner", status: "Success" },
    { id: 2, time: "16:55:01", barcode: "400400400400", productName: "Unknown Item", status: "Failed" }
  ]);

  // Sound effect simulation helper (visual flash & CSS trigger)
  const triggerBeepFeedback = () => {
    setBeepTrigger(true);
    setTimeout(() => setBeepTrigger(false), 300);
  };

  // Perform barcode matching operations
  const processBarcodeSearch = (code) => {
    setScanError("");
    setScannedProduct(null);

    const match = productsDatabase.find(p => p.barcode === code.trim());
    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false });

    if (match) {
      triggerBeepFeedback();
      setScannedProduct({ ...match });
      setRecentScans(prev => [
        { id: Date.now(), time: timestamp, barcode: code, productName: match.name, status: "Success" },
        ...prev
      ]);
    } else {
      setScanError(`No items match barcode: "${code}"`);
      setRecentScans(prev => [
        { id: Date.now(), time: timestamp, barcode: code, productName: "Unknown Item", status: "Failed" },
        ...prev
      ]);
    }
  };

  // Manual Scan Input Form (Mimics USB Barcode scanner pressing Enter)
  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!barcodeInput) return;
    processBarcodeSearch(barcodeInput);
    setBarcodeInput("");
  };

  // Auto camera scan simulation
  const handleSimulateCameraScan = () => {
    if (isScanning) return;
    setIsScanning(true);
    setScanError("");
    setScannedProduct(null);

    // Simulate scanning delay
    setTimeout(() => {
      // Pick random barcode from POS database
      const randomProduct = productsDatabase[Math.floor(Math.random() * productsDatabase.length)];
      processBarcodeSearch(randomProduct.barcode);
      setIsScanning(false);
    }, 1500);
  };

  // Add product to POS Cart
  const handleAddToCart = () => {
    if (!scannedProduct) return;
    setAlertMessage(`"${scannedProduct.name}" added to Point of Sales cart successfully!`);
    setTimeout(() => setAlertMessage(""), 3000);
  };

  // Increment local qty on matched item
  const handleAdjustQty = (amount) => {
    if (!scannedProduct) return;
    setScannedProduct(prev => {
      const nextQty = Math.max(0, prev.qty + amount);
      let nextStatus = "In Stock";
      if (nextQty === 0) nextStatus = "Out of Stock";
      else if (nextQty <= 5) nextStatus = "Low Stock";
      
      return { ...prev, qty: nextQty, status: nextStatus };
    });
  };

  return (
    <div className="scan-barcode-container animate-fade-in">
      <div className="scan-grid">
        
        {/* Left Pane: Interactive Viewport and Input */}
        <div className="scan-main-card card-panel">
          <div className="scan-main-header">
            <h2>Scan Barcode</h2>
            <p>Scan products using camera simulation or manual inputs</p>
          </div>

          {/* Alert Message Toast */}
          {alertMessage && (
            <div className="scan-alert-toast animate-fade-in">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{alertMessage}</span>
            </div>
          )}

          {/* Simulator Viewport */}
          <div className={`scanner-viewport-box ${isScanning ? "scanning" : ""} ${beepTrigger ? "beep-flash" : ""}`}>
            {/* Viewfinder Target frame corners */}
            <div className="corner-target top-left"></div>
            <div className="corner-target top-right"></div>
            <div className="corner-target bottom-left"></div>
            <div className="corner-target bottom-right"></div>

            {/* Neon scan line animation */}
            <div className="scan-laser-line"></div>

            <div className="scanner-viewport-overlay">
              {isScanning ? (
                <div className="overlay-msg-box">
                  <div className="spinner"></div>
                  <span>Analyzing barcode frames...</span>
                </div>
              ) : (
                <div className="overlay-idle-msg">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  <span>Camera Viewfinder Idle</span>
                </div>
              )}
            </div>

            {/* Simulated beep feedback indicators */}
            {beepTrigger && <div className="beep-sound-wave">BEEP!</div>}
          </div>

          {/* Viewport Control Buttons */}
          <div className="scanner-control-bar">
            <button 
              className="btn-primary simulate-scan-btn" 
              onClick={handleSimulateCameraScan}
              disabled={isScanning}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginRight: "0.4rem" }}>
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              {isScanning ? "Scanning..." : "Simulate Camera Scan"}
            </button>

            {/* Manual Gun Input Form */}
            <form onSubmit={handleManualSubmit} className="manual-scan-form">
              <input
                type="text"
                placeholder="Or input barcode (e.g. 123456789012)..."
                className="input-field scanner-input"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                disabled={isScanning}
              />
              <button type="submit" className="btn-secondary scan-submit-btn" disabled={isScanning}>
                Scan
              </button>
            </form>
          </div>

          {/* Feedback details */}
          {scanError && (
            <div className="scan-error-card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>{scanError}</span>
            </div>
          )}

          {/* Matched Product Output Panel */}
          {scannedProduct && (
            <div className="scanned-product-result-card animate-fade-in">
              <div className="product-card-top">
                <div className="product-avatar">
                  {scannedProduct.name.charAt(0)}
                </div>
                <div className="product-header-info">
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <h4>{scannedProduct.name}</h4>
                    <span className={`status-badge ${scannedProduct.status.toLowerCase().replace(/ /g, "-")}`}>
                      {scannedProduct.status}
                    </span>
                  </div>
                  <span className="product-meta">SKU: {scannedProduct.sku} | Brand: {scannedProduct.brand}</span>
                </div>
                <div className="product-price-display">
                  ${scannedProduct.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div className="product-card-details">
                <div className="details-row">
                  <span className="det-label">Warehouse/Shelf Location:</span>
                  <span className="det-val">{scannedProduct.location}</span>
                </div>
                <div className="details-row">
                  <span className="det-label">Scanned Barcode:</span>
                  <span className="det-val font-mono">{scannedProduct.barcode} (EAN-13)</span>
                </div>
                <div className="details-row">
                  <span className="det-label">Stock Quantity:</span>
                  <span className="det-val font-mono">{scannedProduct.qty} Pcs</span>
                </div>
              </div>

              <div className="product-card-actions">
                <button className="btn-primary cart-action-btn" onClick={handleAddToCart}>
                  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginRight: "0.25rem" }}>
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  Add to POS Cart
                </button>

                <div className="stock-adjustment-block">
                  <button className="adjust-btn minus" onClick={() => handleAdjustQty(-1)} title="Decrease Stock">
                    -
                  </button>
                  <span className="adjust-qty-num">{scannedProduct.qty}</span>
                  <button className="adjust-btn plus" onClick={() => handleAdjustQty(1)} title="Increase Stock">
                    +
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Pane: Scan Logs */}
        <div className="scan-history-card card-panel">
          <div className="scan-history-header">
            <h3>Recent Scan Logs</h3>
            <p>Real-time audit track of device scans</p>
          </div>

          <div className="logs-container">
            {recentScans.map(log => (
              <div key={log.id} className="log-row animate-fade-in">
                <div className="log-time-block">
                  <span className="log-time">{log.time}</span>
                  <span className={`log-status-dot ${log.status.toLowerCase()}`}></span>
                </div>
                <div className="log-details-block">
                  <span className="log-product">{log.productName}</span>
                  <span className="log-barcode">{log.barcode}</span>
                </div>
                <span className={`log-badge ${log.status.toLowerCase()}`}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
