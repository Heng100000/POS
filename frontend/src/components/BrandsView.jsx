"use client";

import React, { useState } from "react";
import "./BrandsView.css";

export default function BrandsView() {
  // Mock brands list matching the POS system
  const [brands, setBrands] = useState([
    { id: 1, code: "RLX", name: "Rolex", description: "Classic Swiss luxury watches", statusActive: true, productCount: 15 },
    { id: 2, code: "NKE", name: "Nike", description: "Premium athletic footwear and apparel", statusActive: true, productCount: 42 },
    { id: 3, code: "APL", name: "Apple", description: "High-end consumer electronics and smartphones", statusActive: true, productCount: 33 },
    { id: 4, code: "SNY", name: "Sony", description: "Professional audio and video equipment", statusActive: true, productCount: 12 },
    { id: 5, code: "ADS", name: "Adidas", description: "Sports clothing and accessories", statusActive: true, productCount: 9 },
    { id: 6, code: "LOG", name: "Logitech", description: "Computer peripherals and accessories", statusActive: true, productCount: 18 },
    { id: 7, code: "SMG", name: "Samsung", description: "Smart electronics and displays", statusActive: true, productCount: 22 },
    { id: 8, code: "GEN", name: "Generic", description: "Default generic items", statusActive: true, productCount: 15 }
  ]);

  // View states: "list" | "create" | "edit"
  const [view, setView] = useState("list");
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [formCode, setFormCode] = useState("");
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formStatusActive, setFormStatusActive] = useState(true);

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filter brands
  const filteredBrands = brands.filter((brand) => {
    const matchesSearch =
      brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      brand.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Active" && brand.statusActive) ||
      (statusFilter === "Inactive" && !brand.statusActive);

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredBrands.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBrands = filteredBrands.slice(startIndex, startIndex + itemsPerPage);

  // Handle Edit selection
  const handleSelectEdit = (brand) => {
    setEditingId(brand.id);
    setFormCode(brand.code);
    setFormName(brand.name);
    setFormDescription(brand.description);
    setFormStatusActive(brand.statusActive);
    setView("edit");
  };

  // Open Create View
  const handleOpenCreateView = () => {
    setFormCode("");
    setFormName("");
    setFormDescription("");
    setFormStatusActive(true);
    setView("create");
  };

  // Reset / Back to list
  const handleBackToList = () => {
    setEditingId(null);
    setFormCode("");
    setFormName("");
    setFormDescription("");
    setFormStatusActive(true);
    setView("list");
  };

  // Save / Update Brand
  const handleSaveBrand = (e) => {
    e.preventDefault();
    if (!formCode || !formName) {
      alert("Please fill all required fields");
      return;
    }

    if (view === "edit") {
      // Update
      setBrands(
        brands.map((b) =>
          b.id === editingId
            ? { ...b, code: formCode.toUpperCase(), name: formName, description: formDescription, statusActive: formStatusActive }
            : b
        )
      );
    } else {
      // Create
      const newBrand = {
        id: Date.now(),
        code: formCode.toUpperCase(),
        name: formName,
        description: formDescription,
        statusActive: formStatusActive,
        productCount: 0
      };
      setBrands([newBrand, ...brands]);
    }
    handleBackToList();
    setCurrentPage(1);
  };

  // Delete Brand
  const handleDeleteBrand = (id) => {
    if (confirm("Are you sure you want to delete this brand?")) {
      setBrands(brands.filter((b) => b.id !== id));
      if (editingId === id) handleBackToList();
      setCurrentPage(1);
    }
  };

  // Quick toggle status in table
  const handleToggleStatus = (id) => {
    setBrands(
      brands.map((b) =>
        b.id === id ? { ...b, statusActive: !b.statusActive } : b
      )
    );
  };

  return (
    <div className="brands-view-container animate-fade-in">
      {view === "list" ? (
        /* ================= LIST VIEW ================= */
        <div className="brands-list-card card-panel">
          <div className="brands-header">
            <div className="brands-header-title">
              <h2>Brands</h2>
              <p>Manage product manufacturer brands and labels</p>
            </div>
            <button className="add-brand-btn" onClick={handleOpenCreateView}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Add Brand</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className="brands-filters-bar">
            <div className="brands-search-box">
              <input
                type="text"
                placeholder="Search by name or code..."
                className="input-field"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <svg className="brands-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>

            <div className="filter-group">
              <select
                className="input-field select-field"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active Only</option>
                <option value="Inactive">Inactive Only</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="brands-table-container">
            <table className="brands-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Brand Name</th>
                  <th>Description</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBrands.length > 0 ? (
                  paginatedBrands.map((brand) => (
                    <tr key={brand.id}>
                      <td className="brand-code">{brand.code}</td>
                      <td>
                        <span className="brand-name">{brand.name}</span>
                      </td>
                      <td className="brand-desc">{brand.description || "-"}</td>
                      <td className="brand-count">{brand.productCount} Items</td>
                      <td>
                        <span 
                          className={`status-badge-interactive ${brand.statusActive ? "active" : "inactive"}`}
                          onClick={() => handleToggleStatus(brand.id)}
                          title="Click to toggle status"
                        >
                          {brand.statusActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <div className="brand-actions">
                          <button 
                            className="action-btn edit-btn" 
                            title="Edit"
                            onClick={() => handleSelectEdit(brand)}
                          >
                            <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.5" fill="none">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button 
                            className="action-btn delete-btn" 
                            title="Delete"
                            onClick={() => handleDeleteBrand(brand.id)}
                          >
                            <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.5" fill="none">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="table-empty-row">
                      No brands found matching criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredBrands.length > 0 && (
            <div className="brands-pagination">
              <span className="pagination-info">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredBrands.length)} of {filteredBrands.length} items
              </span>

              <div className="per-page-selector">
                <label>Per Page:</label>
                <select
                  className="per-page-select"
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(parseInt(e.target.value));
                    setCurrentPage(1);
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
              </div>
              
              <div className="pagination-buttons">
                <button
                  className="page-btn"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>
                {Array.from({ length: totalPages || 1 }, (_, idx) => (
                  <button
                    key={idx + 1}
                    className={`page-btn ${currentPage === idx + 1 ? "active" : ""}`}
                    onClick={() => setCurrentPage(idx + 1)}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  className="page-btn"
                  disabled={currentPage === (totalPages || 1)}
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ================= CREATE / EDIT FORM VIEW ================= */
        <div className="brand-form-card card-panel animate-fade-in">
          <div className="form-view-header">
            <button className="back-list-btn" onClick={handleBackToList}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Brands</span>
            </button>
            <div className="form-view-title">
              <h2>{view === "create" ? "Create New Brand" : "Edit Brand Info"}</h2>
              <p>Provide brand code, display name, and details for catalog labeling</p>
            </div>
          </div>

          <form onSubmit={handleSaveBrand} className="full-width-form" style={{ marginTop: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
              <div className="form-group">
                <label>Brand Code <span className="req-star">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. RLX"
                  maxLength="5"
                  required
                  className="input-field"
                  value={formCode}
                  onChange={(e) => setFormCode(e.target.value.toUpperCase())}
                  style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                />
                <span className="form-group-description">Short identifier (max 5 letters)</span>
              </div>

              <div className="form-group">
                <label>Brand Name <span className="req-star">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Rolex"
                  required
                  className="input-field"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: "1.25rem" }}>
              <label>Description</label>
              <textarea
                placeholder="Brief brand details..."
                rows="4"
                className="input-field textarea-field"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                style={{ resize: "vertical" }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: "1.5rem" }}>
              <label>Brand Status</label>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.25rem" }}>
                <div 
                  className={`switch-track ${formStatusActive ? "active" : ""}`}
                  onClick={() => setFormStatusActive(!formStatusActive)}
                >
                  <div className="switch-thumb"></div>
                </div>
                <span style={{ fontSize: "0.8rem", fontWeight: "700", color: formStatusActive ? "var(--color-success)" : "var(--text-muted)" }}>
                  {formStatusActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            <div className="form-actions-row">
              <button type="submit" className="form-submit-btn-primary">
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginRight: "0.25rem" }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>{view === "create" ? "Create Brand" : "Save Changes"}</span>
              </button>
              <button type="button" className="form-cancel-btn-secondary" onClick={handleBackToList}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
