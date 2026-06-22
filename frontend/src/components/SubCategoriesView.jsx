"use client";

import React, { useState } from "react";
import "./SubCategoriesView.css";

export default function SubCategoriesView() {
  // Parent categories (read from pos categories)
  const parentCategories = ["Watch", "Shoes", "Laptop", "Smartphone", "Headphone", "Tablet", "Accessories", "Clothes"];

  // Mock subcategories list matching parent categories
  const [subCategories, setSubCategories] = useState([
    { id: 1, code: "SMW", name: "Smart Watch", parentCategory: "Watch", description: "GPS and fitness smartwatches", statusActive: true, productCount: 8 },
    { id: 2, code: "MCW", name: "Mechanical Watch", parentCategory: "Watch", description: "Automatic and luxury mechanical watches", statusActive: true, productCount: 7 },
    { id: 3, code: "RNS", name: "Running Shoes", parentCategory: "Shoes", description: "Lightweight track and trail sneakers", statusActive: true, productCount: 25 },
    { id: 4, code: "CSS", name: "Casual Shoes", parentCategory: "Shoes", description: "Daily lifestyle leather and canvas shoes", statusActive: true, productCount: 17 },
    { id: 5, code: "GML", name: "Gaming Laptop", parentCategory: "Laptop", description: "High refresh-rate RTX gaming rigs", statusActive: true, productCount: 3 },
    { id: 6, code: "IOS", name: "iOS Devices", parentCategory: "Smartphone", description: "Apple iPhones and iPods", statusActive: true, productCount: 16 },
    { id: 7, code: "AND", name: "Android Devices", parentCategory: "Smartphone", description: "Google, Samsung, and Xiaomi phones", statusActive: true, productCount: 12 },
    { id: 8, code: "WRA", name: "Wireless Audio", parentCategory: "Headphone", description: "Bluetooth earbuds and neckbands", statusActive: false, productCount: 0 }
  ]);

  // View states: "list" | "create" | "edit"
  const [view, setView] = useState("list");
  const [editingId, setEditingId] = useState(null);

  // Form states
  const [formCode, setFormCode] = useState("");
  const [formName, setFormName] = useState("");
  const [formParentCategory, setFormParentCategory] = useState("Watch");
  const [formDescription, setFormDescription] = useState("");
  const [formStatusActive, setFormStatusActive] = useState(true);

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [parentFilter, setParentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Filter sub-categories
  const filteredSubCategories = subCategories.filter((sub) => {
    const matchesSearch =
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.code.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesParent =
      parentFilter === "All" || sub.parentCategory === parentFilter;

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Active" && sub.statusActive) ||
      (statusFilter === "Inactive" && !sub.statusActive);

    return matchesSearch && matchesParent && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredSubCategories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedSubCategories = filteredSubCategories.slice(startIndex, startIndex + itemsPerPage);

  // Handle Edit selection
  const handleSelectEdit = (sub) => {
    setEditingId(sub.id);
    setFormCode(sub.code);
    setFormName(sub.name);
    setFormParentCategory(sub.parentCategory);
    setFormDescription(sub.description);
    setFormStatusActive(sub.statusActive);
    setView("edit");
  };

  // Open Create View
  const handleOpenCreateView = () => {
    setFormCode("");
    setFormName("");
    setFormParentCategory("Watch");
    setFormDescription("");
    setFormStatusActive(true);
    setView("create");
  };

  // Reset / Back to list
  const handleBackToList = () => {
    setEditingId(null);
    setFormCode("");
    setFormName("");
    setFormParentCategory("Watch");
    setFormDescription("");
    setFormStatusActive(true);
    setView("list");
  };

  // Save / Update Sub-Category
  const handleSaveSubCategory = (e) => {
    e.preventDefault();
    if (!formCode || !formName || !formParentCategory) {
      alert("Please fill all required fields");
      return;
    }

    if (view === "edit") {
      // Update
      setSubCategories(
        subCategories.map((s) =>
          s.id === editingId
            ? { ...s, code: formCode.toUpperCase(), name: formName, parentCategory: formParentCategory, description: formDescription, statusActive: formStatusActive }
            : s
        )
      );
    } else {
      // Create
      const newSubCategory = {
        id: Date.now(),
        code: formCode.toUpperCase(),
        name: formName,
        parentCategory: formParentCategory,
        description: formDescription,
        statusActive: formStatusActive,
        productCount: 0
      };
      setSubCategories([newSubCategory, ...subCategories]);
    }
    handleBackToList();
    setCurrentPage(1);
  };

  // Delete Sub-Category
  const handleDeleteSubCategory = (id) => {
    if (confirm("Are you sure you want to delete this sub-category?")) {
      setSubCategories(subCategories.filter((s) => s.id !== id));
      if (editingId === id) handleBackToList();
      setCurrentPage(1);
    }
  };

  // Quick toggle status in table
  const handleToggleStatus = (id) => {
    setSubCategories(
      subCategories.map((s) =>
        s.id === id ? { ...s, statusActive: !s.statusActive } : s
      )
    );
  };

  return (
    <div className="subcategories-view-container animate-fade-in">
      {view === "list" ? (
        /* ================= LIST VIEW ================= */
        <div className="subcategories-list-card card-panel">
          <div className="subcategories-header">
            <div className="subcategories-header-title">
              <h2>Sub Categories</h2>
              <p>Manage second-level product divisions and subgroups</p>
            </div>
            <button className="add-subcategory-btn" onClick={handleOpenCreateView}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Add Sub Category</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className="subcategories-filters-bar">
            <div className="subcategories-search-box">
              <input
                type="text"
                placeholder="Search sub-categories..."
                className="input-field"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <svg className="subcategories-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>

            <div className="filter-dropdowns">
              <div className="filter-group">
                <select
                  className="input-field select-field"
                  value={parentFilter}
                  onChange={(e) => {
                    setParentFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="All">All Parents</option>
                  {parentCategories.map((parent) => (
                    <option key={parent} value={parent}>
                      {parent}
                    </option>
                  ))}
                </select>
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
          </div>

          {/* Table */}
          <div className="subcategories-table-container">
            <table className="subcategories-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Sub-Category</th>
                  <th>Parent Category</th>
                  <th>Description</th>
                  <th>Products</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedSubCategories.length > 0 ? (
                  paginatedSubCategories.map((sub) => (
                    <tr key={sub.id}>
                      <td className="subcategory-code">{sub.code}</td>
                      <td>
                        <span className="subcategory-name">{sub.name}</span>
                      </td>
                      <td>
                        <span className="parent-category-tag">{sub.parentCategory}</span>
                      </td>
                      <td className="subcategory-desc">{sub.description || "-"}</td>
                      <td className="subcategory-count">{sub.productCount} Items</td>
                      <td>
                        <span 
                          className={`status-badge-interactive ${sub.statusActive ? "active" : "inactive"}`}
                          onClick={() => handleToggleStatus(sub.id)}
                          title="Click to toggle status"
                        >
                          {sub.statusActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>
                        <div className="subcategory-actions">
                          <button 
                            className="action-btn edit-btn" 
                            title="Edit"
                            onClick={() => handleSelectEdit(sub)}
                          >
                            <svg viewBox="0 0 24 24" width="13" height="13" stroke="currentColor" strokeWidth="2.5" fill="none">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button 
                            className="action-btn delete-btn" 
                            title="Delete"
                            onClick={() => handleDeleteSubCategory(sub.id)}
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
                    <td colSpan="7" className="table-empty-row">
                      No sub-categories found matching criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredSubCategories.length > 0 && (
            <div className="subcategories-pagination">
              <span className="pagination-info">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredSubCategories.length)} of {filteredSubCategories.length} items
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
        <div className="subcategory-form-card card-panel animate-fade-in">
          <div className="form-view-header">
            <button className="back-list-btn" onClick={handleBackToList}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Sub Categories</span>
            </button>
            <div className="form-view-title">
              <h2>{view === "create" ? "Create New Sub Category" : "Edit Sub Category Info"}</h2>
              <p>Provide sub-category code, display name, and select the parent category classification</p>
            </div>
          </div>

          <form onSubmit={handleSaveSubCategory} className="full-width-form" style={{ marginTop: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
              <div className="form-group">
                <label>Sub-Category Code <span className="req-star">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. SMW"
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
                <label>Sub-Category Name <span className="req-star">*</span></label>
                <input
                  type="text"
                  placeholder="e.g. Smart Watch"
                  required
                  className="input-field"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Parent Category <span className="req-star">*</span></label>
                <select
                  className="input-field select-field"
                  value={formParentCategory}
                  onChange={(e) => setFormParentCategory(e.target.value)}
                >
                  {parentCategories.map((parent) => (
                    <option key={parent} value={parent}>
                      {parent}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: "1.25rem" }}>
              <label>Description</label>
              <textarea
                placeholder="Brief sub-category details..."
                rows="4"
                className="input-field textarea-field"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                style={{ resize: "vertical" }}
              />
            </div>

            <div className="form-group" style={{ marginBottom: "1.5rem" }}>
              <label>Sub-Category Status</label>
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
                <span>{view === "create" ? "Create Sub Category" : "Save Changes"}</span>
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
