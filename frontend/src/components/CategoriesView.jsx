"use client";

import React, { useState } from "react";
import "./CategoriesView.css";

export default function CategoriesView() {
  // Mock categories list matching the POS system
  const [categories, setCategories] = useState([
    { id: 1, code: "WAT", name: "Watch", description: "Luxury and smart watch collections", statusActive: true, productCount: 15 },
    { id: 2, code: "SHS", name: "Shoes", description: "Athletic and casual footwear", statusActive: true, productCount: 42 },
    { id: 3, code: "LAP", name: "Laptop", description: "High-performance laptops and workstations", statusActive: true, productCount: 5 },
    { id: 4, code: "PHN", name: "Smartphone", description: "Latest flagship and budget mobile devices", statusActive: true, productCount: 28 },
    { id: 5, code: "HDP", name: "Headphone", description: "Noise-canceling and wireless audio devices", statusActive: true, productCount: 12 },
    { id: 6, code: "TAB", name: "Tablet", description: "Portable touch-screen tablet PCs", statusActive: true, productCount: 8 },
    { id: 7, code: "ACC", name: "Accessories", description: "Charging cables, adapters, and daily gears", statusActive: true, productCount: 19 },
    { id: 8, code: "CLT", name: "Clothes", description: "Seasonal and athletic garments", statusActive: false, productCount: 0 }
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

  // Filter categories
  const filteredCategories = categories.filter((cat) => {
    const matchesSearch =
      cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Active" && cat.statusActive) ||
      (statusFilter === "Inactive" && !cat.statusActive);

    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCategories = filteredCategories.slice(startIndex, startIndex + itemsPerPage);

  // Handle Edit selection
  const handleSelectEdit = (cat) => {
    setEditingId(cat.id);
    setFormCode(cat.code);
    setFormName(cat.name);
    setFormDescription(cat.description);
    setFormStatusActive(cat.statusActive);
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

  // Reset/Back to list
  const handleBackToList = () => {
    setEditingId(null);
    setFormCode("");
    setFormName("");
    setFormDescription("");
    setFormStatusActive(true);
    setView("list");
  };

  // Save / Update Category
  const handleSaveCategory = (e) => {
    e.preventDefault();
    if (!formCode || !formName) {
      alert("Please fill all required fields");
      return;
    }

    if (view === "edit") {
      // Update
      setCategories(
        categories.map((c) =>
          c.id === editingId
            ? { ...c, code: formCode.toUpperCase(), name: formName, description: formDescription, statusActive: formStatusActive }
            : c
        )
      );
    } else {
      // Create
      const newCategory = {
        id: Date.now(),
        code: formCode.toUpperCase(),
        name: formName,
        description: formDescription,
        statusActive: formStatusActive,
        productCount: 0
      };
      setCategories([newCategory, ...categories]);
    }
    handleBackToList();
    setCurrentPage(1);
  };

  // Delete Category
  const handleDeleteCategory = (id) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((c) => c.id !== id));
      if (editingId === id) handleBackToList();
      setCurrentPage(1);
    }
  };

  // Quick toggle status in table
  const handleToggleStatus = (id) => {
    setCategories(
      categories.map((c) =>
        c.id === id ? { ...c, statusActive: !c.statusActive } : c
      )
    );
  };

  return (
    <div className="categories-view-container animate-fade-in">
      {view === "list" ? (
        /* ================= LIST VIEW ================= */
        <div className="categories-list-card card-panel">
          <div className="categories-header">
            <div className="categories-header-title">
              <h2>Categories</h2>
              <p>Manage product classifications and tags</p>
            </div>
            <button className="add-category-btn" onClick={handleOpenCreateView}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Add Category</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className="categories-filters-bar">
            <div className="categories-search-box">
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
              <svg className="categories-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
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
          <div className="categories-table-container">
            <table className="categories-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Category Name</th>
                  <th>Description</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedCategories.length > 0 ? (
                  paginatedCategories.map((cat) => (
                    <tr key={cat.id}>
                      <td className="category-code">{cat.code}</td>
                      <td>
                        <span className="category-name">{cat.name}</span>
                      </td>
                      <td className="category-desc">{cat.description || "-"}</td>
                      <td className="category-count">{cat.productCount} Items</td>
                      <td>
                        <span 
                          className={`status-badge-interactive ${cat.statusActive ? "active" : "inactive"}`}
                          onClick={() => handleToggleStatus(cat.id)}
                          title="Click to toggle status"
                        >
                          {cat.statusActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <div className="category-actions">
                          <button 
                            className="action-btn edit-btn" 
                            title="Edit"
                            onClick={() => handleSelectEdit(cat)}
                          >
                            <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.5" fill="none">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button 
                            className="action-btn delete-btn" 
                            title="Delete"
                            onClick={() => handleDeleteCategory(cat.id)}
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
                      No categories found matching criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredCategories.length > 0 && (
            <div className="categories-pagination">
              <span className="pagination-info">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredCategories.length)} of {filteredCategories.length} items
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
        <div className="category-form-card card-panel animate-fade-in">
          <div className="form-view-header">
            <button className="back-list-btn" onClick={handleBackToList}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Categories</span>
            </button>
            <div className="form-view-title">
              <h2>{view === "create" ? "Create New Category" : "Edit Category Info"}</h2>
              <p>Provide category code, display name, and details for classifications</p>
            </div>
          </div>

          <form onSubmit={handleSaveCategory} className="full-width-form" style={{ marginTop: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
              <div className="form-group">
                <label>Category Code <span className="req-star">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. WAT"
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
                <label>Category Name <span className="req-star">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Watch"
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
                placeholder="Brief category details..."
                rows="4"
                className="input-field textarea-field"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                style={{ resize: "vertical" }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: "1.5rem" }}>
              <label>Category Status</label>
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
                <span>{view === "create" ? "Create Category" : "Save Changes"}</span>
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
