"use client";

import React, { useState, useEffect } from "react";
import "./ProductsView.css";

export default function ProductsView({ formConfig = { showUom: true, showExpiry: true, showWarranty: true, showSupplier: true } }) {
  // Mock products list with comprehensive fields loaded from localStorage or fallback
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("smart_pos_products");
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      const initialProducts = [
        { 
          id: 1, 
          name: "Rolex Submariner", 
          category: "Watch", 
          brand: "Rolex",
          price: 12500.0, 
          qty: 15, 
          status: "In Stock", 
          sku: "RLX-4920",
          description: "Classic luxury dive watch with steel finish.",
          purchasePrice: 9500.0,
          taxRate: "10",
          alertThreshold: 3,
          shelfLocation: "Vault A",
          barcodeType: "Code128",
          barcodeValue: "123456789012",
          uom: "Pcs",
          statusActive: true,
          expiryDate: "",
          batchNumber: "",
          warranty: "2 Years",
          serialNumber: "S/N: RLX-482-B",
          supplier: "Supplier B (Luxury)"
        },
        { 
          id: 2, 
          name: "Nike Air Max 90", 
          category: "Shoes", 
          brand: "Nike",
          price: 150.0, 
          qty: 42, 
          status: "In Stock", 
          sku: "NKE-8392",
          description: "Classic running sneakers with air cushioning.",
          purchasePrice: 80.0,
          taxRate: "10",
          alertThreshold: 5,
          shelfLocation: "Row 3 Shelf B",
          barcodeType: "EAN-13",
          barcodeValue: "987654321098",
          uom: "Pcs",
          statusActive: true,
          expiryDate: "",
          batchNumber: "",
          warranty: "None",
          serialNumber: "",
          supplier: "Generic Supplier"
        },
        { 
          id: 3, 
          name: "MacBook Pro M3", 
          category: "Laptop", 
          brand: "Apple",
          price: 2499.0, 
          qty: 5, 
          status: "Low Stock", 
          sku: "APP-9021",
          description: "High performance workstation laptop.",
          purchasePrice: 2000.0,
          taxRate: "10",
          alertThreshold: 5,
          shelfLocation: "Row 1 Shelf A",
          barcodeType: "Code128",
          barcodeValue: "112233445566",
          uom: "Pcs",
          statusActive: true,
          expiryDate: "",
          batchNumber: "",
          warranty: "1 Year",
          serialNumber: "S/N: C02F8291",
          supplier: "Supplier A (Electronics)"
        },
        { 
          id: 4, 
          name: "iPhone 15 Pro Max", 
          category: "Smartphone", 
          brand: "Apple",
          price: 1199.0, 
          qty: 28, 
          status: "In Stock", 
          sku: "APP-1520",
          description: "Titanium design, powerful A17 Pro chip.",
          purchasePrice: 900.0,
          taxRate: "10",
          alertThreshold: 5,
          shelfLocation: "Row 1 Shelf B",
          barcodeType: "Code128",
          barcodeValue: "223344556677",
          uom: "Pcs",
          statusActive: true,
          expiryDate: "",
          batchNumber: "",
          warranty: "1 Year",
          serialNumber: "IMEI: 35829103",
          supplier: "Supplier A (Electronics)"
        },
        { 
          id: 5, 
          name: "Sony WH-1000XM5", 
          category: "Headphone", 
          brand: "Sony",
          price: 399.0, 
          qty: 0, 
          status: "Out of Stock", 
          sku: "SNY-5021",
          description: "Industry leading noise-canceling headphones.",
          purchasePrice: 280.0,
          taxRate: "10",
          alertThreshold: 2,
          shelfLocation: "Row 2 Shelf C",
          barcodeType: "EAN-13",
          barcodeValue: "334455667788",
          uom: "Pcs",
          statusActive: false,
          expiryDate: "",
          batchNumber: "",
          warranty: "1 Year",
          serialNumber: "S/N: SNY-2910",
          supplier: "Generic Supplier"
        }
      ];
      setProducts(initialProducts);
      localStorage.setItem("smart_pos_products", JSON.stringify(initialProducts));
    }
  }, []);

  const saveProductsList = (newList) => {
    setProducts(newList);
    localStorage.setItem("smart_pos_products", JSON.stringify(newList));
  };

  // View states: "list" | "create" | "edit"
  const [view, setView] = useState("list");
  const [editingProduct, setEditingProduct] = useState(null);

  // Filter and search states
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Dynamic field toggles for SaaS flexibility read from global formConfig
  const { showUom, showExpiry, showWarranty, showSupplier } = formConfig;

  // Form states for Create/Edit View
  const [formName, setFormName] = useState("");
  const [formSku, setFormSku] = useState("");
  const [formCategory, setFormCategory] = useState("Watch");
  const [formBrand, setFormBrand] = useState("Generic");
  const [formDescription, setFormDescription] = useState("");
  const [formPurchasePrice, setFormPurchasePrice] = useState("");
  const [formSellingPrice, setFormSellingPrice] = useState("");
  const [formTaxRate, setFormTaxRate] = useState("10"); // 10%
  const [formStockQty, setFormStockQty] = useState("");
  const [formAlertThreshold, setFormAlertThreshold] = useState("5");
  const [formShelfLocation, setFormShelfLocation] = useState("");
  const [formBarcodeType, setFormBarcodeType] = useState("Code128");
  const [formBarcodeValue, setFormBarcodeValue] = useState("");
  const [formImage, setFormImage] = useState(null);

  // New SaaS comprehensive form fields
  const [formUom, setFormUom] = useState("Pcs");
  const [formStatusActive, setFormStatusActive] = useState(true);
  const [formExpiryDate, setFormExpiryDate] = useState("");
  const [formBatchNumber, setFormBatchNumber] = useState("");
  const [formWarranty, setFormWarranty] = useState("");
  const [formSerialNumber, setFormSerialNumber] = useState("");
  const [formSupplier, setFormSupplier] = useState("Generic Supplier");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Dropdown list options
  const categories = ["Watch", "Shoes", "Laptop", "Smartphone", "Headphone", "Tablet", "Accessories", "Clothes"];
  const brands = ["Rolex", "Nike", "Apple", "Sony", "Adidas", "Logitech", "Samsung", "Generic"];
  const taxRates = [
    { label: "None (0%)", value: "0" },
    { label: "VAT (10%)", value: "10" },
    { label: "Service Tax (5%)", value: "5" },
    { label: "Import Duty (15%)", value: "15" }
  ];
  const uoms = ["Pcs", "Box", "Kg", "Bottle", "Pack", "Dozen", "Liter"];
  const suppliers = ["Generic Supplier", "Supplier A (Electronics)", "Supplier B (Luxury)", "Supplier C (Groceries)"];

  // Helper to generate SKU & Barcode
  const generateRandomSku = (cat) => {
    const prefix = cat ? cat.substring(0, 3).toUpperCase() : "PRD";
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `${prefix}-${rand}`;
  };

  const generateRandomBarcode = () => {
    return Math.floor(100000000000 + Math.random() * 900000000000).toString();
  };

  // Profit calculations
  const purchaseVal = parseFloat(formPurchasePrice) || 0;
  const sellingVal = parseFloat(formSellingPrice) || 0;
  const profitVal = sellingVal - purchaseVal;
  const profitMarginPercent = sellingVal > 0 ? (profitVal / sellingVal) * 100 : 0;

  // Filter products for List View
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === "All" || product.category === categoryFilter;
    const matchesStatus = statusFilter === "All" || product.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  // Open Create Form View
  const handleOpenCreateView = () => {
    setFormName("");
    setFormSku(generateRandomSku("Watch"));
    setFormCategory("Watch");
    setFormBrand("Generic");
    setFormDescription("");
    setFormPurchasePrice("");
    setFormSellingPrice("");
    setFormTaxRate("10");
    setFormStockQty("");
    setFormAlertThreshold("5");
    setFormShelfLocation("");
    setFormBarcodeType("Code128");
    setFormBarcodeValue(generateRandomBarcode());
    setFormImage(null);
    
    // Reset new SaaS fields
    setFormUom("Pcs");
    setFormStatusActive(true);
    setFormExpiryDate("");
    setFormBatchNumber("");
    setFormWarranty("");
    setFormSerialNumber("");
    setFormSupplier("Generic Supplier");

    setView("create");
  };

  // Open Edit Form View
  const handleOpenEditView = (product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormSku(product.sku);
    setFormCategory(product.category);
    setFormBrand(product.brand || "Generic");
    setFormDescription(product.description || "");
    setFormPurchasePrice(product.purchasePrice || "");
    setFormSellingPrice(product.price || "");
    setFormTaxRate(product.taxRate || "10");
    setFormStockQty(product.qty || "");
    setFormAlertThreshold(product.alertThreshold || "5");
    setFormShelfLocation(product.shelfLocation || "");
    setFormBarcodeType(product.barcodeType || "Code128");
    setFormBarcodeValue(product.barcodeValue || "");
    setFormImage(null);
    
    // Set SaaS fields
    setFormUom(product.uom || "Pcs");
    setFormStatusActive(product.statusActive !== false);
    setFormExpiryDate(product.expiryDate || "");
    setFormBatchNumber(product.batchNumber || "");
    setFormWarranty(product.warranty || "");
    setFormSerialNumber(product.serialNumber || "");
    setFormSupplier(product.supplier || "Generic Supplier");

    setView("edit");
  };

  // Handle Form Submit (Create/Edit)
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formName || !formSku || !formSellingPrice) {
      alert("Please fill all required fields");
      return;
    }

    const priceNum = parseFloat(formSellingPrice) || 0;
    const qtyNum = parseInt(formStockQty) || 0;
    const thresholdNum = parseInt(formAlertThreshold) || 5;

    let status = "In Stock";
    if (qtyNum === 0) status = "Out of Stock";
    else if (qtyNum <= thresholdNum) status = "Low Stock";

    if (view === "create") {
      const newProduct = {
        id: Date.now(),
        name: formName,
        sku: formSku.toUpperCase(),
        category: formCategory,
        brand: formBrand,
        price: priceNum,
        qty: qtyNum,
        status: status,
        description: formDescription,
        purchasePrice: parseFloat(formPurchasePrice) || 0,
        taxRate: formTaxRate,
        alertThreshold: thresholdNum,
        shelfLocation: formShelfLocation,
        barcodeType: formBarcodeType,
        barcodeValue: formBarcodeValue,
        // SaaS fields
        uom: formUom,
        statusActive: formStatusActive,
        expiryDate: showExpiry ? formExpiryDate : "",
        batchNumber: showExpiry ? formBatchNumber : "",
        warranty: showWarranty ? formWarranty : "",
        serialNumber: showWarranty ? formSerialNumber : "",
        supplier: showSupplier ? formSupplier : "Generic Supplier"
      };

      saveProductsList([newProduct, ...products]);
    } else if (view === "edit" && editingProduct) {
      saveProductsList(
        products.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formName,
                sku: formSku.toUpperCase(),
                category: formCategory,
                brand: formBrand,
                price: priceNum,
                qty: qtyNum,
                status: status,
                description: formDescription,
                purchasePrice: parseFloat(formPurchasePrice) || 0,
                taxRate: formTaxRate,
                alertThreshold: thresholdNum,
                shelfLocation: formShelfLocation,
                barcodeType: formBarcodeType,
                barcodeValue: formBarcodeValue,
                // SaaS fields
                uom: formUom,
                statusActive: formStatusActive,
                expiryDate: showExpiry ? formExpiryDate : "",
                batchNumber: showExpiry ? formBatchNumber : "",
                warranty: showWarranty ? formWarranty : "",
                serialNumber: showWarranty ? formSerialNumber : "",
                supplier: showSupplier ? formSupplier : "Generic Supplier"
              }
            : p
        )
      );
    }

    setView("list");
    setCurrentPage(1);
  };

  // Handle Delete
  const handleDeleteProduct = (id) => {
    if (confirm("Are you sure you want to delete this product?")) {
      saveProductsList(products.filter((product) => product.id !== id));
      setCurrentPage(1);
    }
  };

  // Get status class for badges
  const getStatusClass = (status) => {
    switch (status) {
      case "In Stock":
        return "status-in-stock";
      case "Low Stock":
        return "status-low-stock";
      case "Out of Stock":
        return "status-out-of-stock";
      default:
        return "";
    }
  };

  return (
    <div className="products-container animate-fade-in">
      {view === "list" ? (
        /* ================= LIST VIEW ================= */
        <div className="products-view card-panel">
          {/* Header */}
          <div className="products-header">
            <div className="products-header-title">
              <h2>Products Management</h2>
              <p>View, search, filter, and manage your inventory items</p>
            </div>
            <button className="add-product-btn" onClick={handleOpenCreateView}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Add Product</span>
            </button>
          </div>

          {/* Filters Bar */}
          <div className="products-filters-bar">
            <div className="products-search-box">
              <input
                type="text"
                placeholder="Search by name or SKU..."
                className="input-field"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <svg className="products-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>

            <div className="filter-dropdowns">
              <div className="filter-group">
                <label>Category</label>
                <select
                  className="input-field select-field"
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="All">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Status</label>
                <select
                  className="input-field select-field"
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                >
                  <option value="All">All Statuses</option>
                  <option value="In Stock">In Stock</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="products-table-container">
            <table className="products-table">
              <thead>
                <tr>
                  <th>SKU</th>
                  <th>Product Info</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Stock Qty</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedProducts.length > 0 ? (
                  paginatedProducts.map((product) => (
                    <tr key={product.id}>
                      <td className="product-sku">{product.sku}</td>
                      <td>
                        <div className="product-info-cell">
                          <div className="product-avatar-box">
                            {product.name.charAt(0)}
                          </div>
                          <div>
                            <span className="product-name">{product.name}</span>
                            {product.statusActive === false && (
                              <span className="product-status-inactive-tag">Inactive</span>
                            )}
                            {product.shelfLocation && (
                              <span className="product-location-sub">Loc: {product.shelfLocation}</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="product-category-tag">{product.category}</span>
                      </td>
                      <td>{product.brand || "Generic"}</td>
                      <td className="product-price">
                        ${product.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="product-qty">{product.qty} {product.uom || "Pcs"}</td>
                      <td>
                        <span className={`products-status-badge ${getStatusClass(product.status)}`}>
                          {product.status}
                        </span>
                      </td>
                      <td>
                        <div className="product-actions">
                          <button 
                            className="action-btn edit-btn" 
                            title="Edit" 
                            onClick={() => handleOpenEditView(product)}
                          >
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>
                          <button 
                            className="action-btn delete-btn" 
                            title="Delete" 
                            onClick={() => handleDeleteProduct(product.id)}
                          >
                            <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none">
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
                    <td colSpan="8" className="table-empty-row">
                      No products found matching the criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="products-pagination">
              <span className="pagination-info">
                Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredProducts.length)} of {filteredProducts.length} items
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
        /* ================= CREATE / EDIT VIEW (FULL PAGE) ================= */
        <div className="product-form-view card-panel animate-fade-in">
          {/* Header */}
          <div className="form-view-header">
            <button className="back-list-btn" onClick={() => setView("list")}>
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Back to Products</span>
            </button>
            <div className="form-view-title">
              <h2>{view === "create" ? "Create New Product" : "Edit Product Info"}</h2>
              <p>Provide comprehensive product catalog details, stock configurations, and parameters</p>
            </div>
          </div>

          <form onSubmit={handleSaveProduct} className="comprehensive-form-grid">
            {/* Left Column: Form Details */}
            <div className="form-details-column">
              {/* Section 1: Basic Information */}
              <div className="form-section-card">
                <div className="form-section-title-wrapper">
                  <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="4" width="18" height="12" rx="2" />
                    <circle cx="9" cy="10" r="2" />
                    <path d="M15 13a3 3 0 00-6 0h6z" />
                  </svg>
                  <h3 className="form-section-title-tag">Basic Information</h3>
                </div>
                
                <div className="form-group">
                  <label>Product Name <span className="req-star">*</span></label>
                  <input
                    type="text"
                    placeholder="e.g. Rolex Submariner Black Dial"
                    className="input-field"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-row-group">
                  <div className="form-group flex-1">
                    <label>SKU (Product Code) <span className="req-star">*</span></label>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <input
                        type="text"
                        placeholder="e.g. RLX-4920"
                        className="input-field"
                        value={formSku}
                        onChange={(e) => setFormSku(e.target.value)}
                        required
                        style={{ textTransform: "uppercase" }}
                      />
                      <button 
                        type="button" 
                        className="form-action-btn-secondary" 
                        onClick={() => setFormSku(generateRandomSku(formCategory))}
                        title="Generate SKU"
                      >
                        Auto
                      </button>
                    </div>
                  </div>

                  <div className="form-group flex-1">
                    <label>Category <span className="req-star">*</span></label>
                    <select
                      className="input-field select-field"
                      value={formCategory}
                      onChange={(e) => {
                        const newCat = e.target.value;
                        setFormCategory(newCat);
                        // Regenerate SKU if it was empty or matching standard random format
                        if (formSku.startsWith("PRD-") || formSku.includes("-")) {
                          setFormSku(generateRandomSku(newCat));
                        }
                      }}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group flex-1">
                    <label>Brand</label>
                    <select
                      className="input-field select-field"
                      value={formBrand}
                      onChange={(e) => setFormBrand(e.target.value)}
                    >
                      {brands.map((br) => (
                        <option key={br} value={br}>
                          {br}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* SaaS Row 2: Status, UOM, and Supplier */}
                <div className="form-row-group">
                  <div className="form-group flex-1">
                    <label>Product Status</label>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.45rem" }}>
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

                  {showUom && (
                    <div className="form-group flex-1">
                      <label>Unit of Measure (UOM)</label>
                      <select
                        className="input-field select-field"
                        value={formUom}
                        onChange={(e) => setFormUom(e.target.value)}
                      >
                        {uoms.map((u) => (
                          <option key={u} value={u}>
                            {u}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {showSupplier && (
                    <div className="form-group flex-1">
                      <label>Supplier / Vendor</label>
                      <select
                        className="input-field select-field"
                        value={formSupplier}
                        onChange={(e) => setFormSupplier(e.target.value)}
                      >
                        {suppliers.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Product Description</label>
                  <textarea
                    rows="3"
                    placeholder="Enter detailed description of the product for POS display..."
                    className="input-field textarea-field"
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                  ></textarea>
                </div>
              </div>

              {/* Section 2: Pricing & Taxation */}
              <div className="form-section-card">
                <div className="form-section-title-wrapper">
                  <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <line x1="12" y1="4" x2="12" y2="20" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                  </svg>
                  <h3 className="form-section-title-tag">Pricing & Taxation</h3>
                </div>
                
                <div className="form-row-group">
                  <div className="form-group flex-1">
                    <label>Purchase Price (Cost, $) <span className="req-star">*</span></label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="input-field"
                      value={formPurchasePrice}
                      onChange={(e) => setFormPurchasePrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group flex-1">
                    <label>Selling Price (Retail, $) <span className="req-star">*</span></label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      className="input-field"
                      value={formSellingPrice}
                      onChange={(e) => setFormSellingPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group flex-1">
                    <label>Tax Rate</label>
                    <select
                      className="input-field select-field"
                      value={formTaxRate}
                      onChange={(e) => setFormTaxRate(e.target.value)}
                    >
                      {taxRates.map((tr) => (
                        <option key={tr.value} value={tr.value}>
                          {tr.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Interactive margin calculator display */}
                {(purchaseVal > 0 || sellingVal > 0) && (
                  <div className="form-margin-display">
                    <div className="margin-col">
                      <span className="margin-label">Calculated Profit:</span>
                      <span className={`margin-value ${profitVal >= 0 ? "profit-positive" : "profit-negative"}`}>
                        ${profitVal.toFixed(2)}
                      </span>
                    </div>
                    <div className="margin-col border-left-divider">
                      <span className="margin-label">Profit Margin:</span>
                      <span className={`margin-value ${profitVal >= 0 ? "profit-positive" : "profit-negative"}`}>
                        {profitMarginPercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Section 3: Inventory & Warehouse */}
              <div className="form-section-card">
                <div className="form-section-title-wrapper">
                  <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  <h3 className="form-section-title-tag">Inventory & Location</h3>
                </div>
                
                <div className="form-row-group">
                  <div className="form-group flex-1">
                    <label>Opening Stock Quantity <span className="req-star">*</span></label>
                    <input
                      type="number"
                      placeholder="0"
                      className="input-field"
                      value={formStockQty}
                      onChange={(e) => setFormStockQty(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group flex-1">
                    <label>Low Stock Alert Threshold</label>
                    <input
                      type="number"
                      placeholder="5"
                      className="input-field"
                      value={formAlertThreshold}
                      onChange={(e) => setFormAlertThreshold(e.target.value)}
                    />
                  </div>

                  <div className="form-group flex-1">
                    <label>Warehouse/Shelf Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Aisle 3, Row B"
                      className="input-field"
                      value={formShelfLocation}
                      onChange={(e) => setFormShelfLocation(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Expiry & Batch Tracking (Conditional) */}
              {showExpiry && (
                <div className="form-section-card animate-fade-in">
                  <div className="form-section-title-wrapper">
                    <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <h3 className="form-section-title-tag">Expiry & Batch Tracking</h3>
                  </div>
                  <div className="form-row-group">
                    <div className="form-group flex-1">
                      <label>Expiry Date</label>
                      <input
                        type="date"
                        className="input-field"
                        value={formExpiryDate}
                        onChange={(e) => setFormExpiryDate(e.target.value)}
                      />
                    </div>
                    <div className="form-group flex-1">
                      <label>Batch / Lot Number</label>
                      <input
                        type="text"
                        placeholder="e.g. BATCH-2026-09"
                        className="input-field"
                        value={formBatchNumber}
                        onChange={(e) => setFormBatchNumber(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Section 5: Warranty & Serial Info (Conditional) */}
              {showWarranty && (
                <div className="form-section-card animate-fade-in">
                  <div className="form-section-title-wrapper">
                    <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <h3 className="form-section-title-tag">Warranty & Serial Info</h3>
                  </div>
                  <div className="form-row-group">
                    <div className="form-group flex-1">
                      <label>Warranty Period</label>
                      <input
                        type="text"
                        placeholder="e.g. 12 Months, 2 Years"
                        className="input-field"
                        value={formWarranty}
                        onChange={(e) => setFormWarranty(e.target.value)}
                      />
                    </div>
                    <div className="form-group flex-1">
                      <label>Serial Number / IMEI</label>
                      <input
                        type="text"
                        placeholder="e.g. S/N: 9812A-B9"
                        className="input-field"
                        value={formSerialNumber}
                        onChange={(e) => setFormSerialNumber(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Form Action Buttons (Moved to bottom-left) */}
              <div className="form-actions-row">
                <button type="submit" className="form-submit-btn-primary">
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginRight: "0.25rem" }}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{view === "create" ? "Create Product" : "Save Changes"}</span>
                </button>
                <button type="button" className="form-cancel-btn-secondary" onClick={() => setView("list")}>
                  Cancel
                </button>
              </div>
            </div>

            {/* Right Column: Media, Barcode & Action Summary */}
            <div className="form-sidebar-column">
              {/* Media Upload Box */}
              <div className="form-section-card">
                <div className="form-section-title-wrapper">
                  <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <h3 className="form-section-title-tag">Product Image</h3>
                </div>
                <div className="image-drag-drop-box">
                  <svg viewBox="0 0 24 24" width="36" height="36" stroke="currentColor" strokeWidth="1.5" fill="none" style={{ color: "var(--text-muted)", marginBottom: "0.5rem" }}>
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span className="image-upload-title">Click or drag image to upload</span>
                  <span className="image-upload-desc">Supports PNG, JPG (Max 2MB)</span>
                  <input type="file" className="hidden-file-input" disabled />
                </div>
              </div>

              {/* Barcode Configurations */}
              <div className="form-section-card">
                <div className="form-section-title-wrapper">
                  <svg className="form-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m0 11v1m5-16v2m0 8v2M4 8h16M4 16h16M6 4v16M18 4v16" />
                  </svg>
                  <h3 className="form-section-title-tag">Barcode Settings</h3>
                </div>
                
                <div className="form-group" style={{ marginBottom: "0.75rem" }}>
                  <label>Barcode Standard</label>
                  <select
                    className="input-field select-field"
                    value={formBarcodeType}
                    onChange={(e) => setFormBarcodeType(e.target.value)}
                  >
                    <option value="Code128">Code128 (Standard)</option>
                    <option value="EAN-13">EAN-13 (Retail)</option>
                    <option value="UPC-A">UPC-A (North America)</option>
                    <option value="QR-Code">QR Code</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Barcode Value</label>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <input
                      type="text"
                      placeholder="e.g. 98210382"
                      className="input-field"
                      value={formBarcodeValue}
                      onChange={(e) => setFormBarcodeValue(e.target.value)}
                      style={{ fontFamily: "var(--font-geist-mono), monospace" }}
                    />
                    <button 
                      type="button" 
                      className="form-action-btn-secondary"
                      onClick={() => setFormBarcodeValue(generateRandomBarcode())}
                      title="Generate Barcode"
                    >
                      Gen
                    </button>
                  </div>
                </div>

                {formBarcodeValue && (
                  <div className="barcode-mock-render-box">
                    {/* Mock barcode lines visual */}
                    <div className="barcode-bars-line">
                      <div className="bar-t"></div><div className="bar-m"></div><div className="bar-t"></div>
                      <div className="bar-s"></div><div className="bar-m"></div><div className="bar-s"></div>
                      <div className="bar-t"></div><div className="bar-t"></div><div className="bar-s"></div>
                      <div className="bar-m"></div><div className="bar-s"></div><div className="bar-t"></div>
                    </div>
                    <span className="barcode-render-txt">{formBarcodeValue}</span>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
