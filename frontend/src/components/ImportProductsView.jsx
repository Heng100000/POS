"use client";

import React, { useState, useRef, useEffect } from "react";
import "./ImportProductsView.css";

export default function ImportProductsView() {
  // POS categories, brands, uoms, suppliers for validation warnings
  const categories = ["Watch", "Shoes", "Laptop", "Smartphone", "Headphone", "Tablet", "Accessories", "Clothes"];
  const brands = ["Rolex", "Nike", "Apple", "Sony", "Adidas", "Logitech", "Samsung", "Generic"];

  // States
  const [fileData, setFileData] = useState(null); // { headers: [], rows: [] }
  const [fieldMappings, setFieldMappings] = useState({}); // systemField -> fileHeader
  const [previewRows, setPreviewRows] = useState([]); // list of row objects containing values
  const [errorsSummary, setErrorsSummary] = useState({ errors: 0, warnings: 0, isValid: true });
  const [rowValidation, setRowValidation] = useState([]); // Array of { id: { field: { type: 'error'|'warning', msg: '' } } }
  
  // Navigation / UI States
  const [step, setStep] = useState(1); // 1: Upload, 2: Map Fields, 3: Validate & Edit, 4: Importing / Done
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState("");
  const [isImporting, setIsImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importLogs, setImportLogs] = useState([]);
  const [alertMessage, setAlertMessage] = useState("");

  // Editing state for table cell
  const [editingCell, setEditingCell] = useState(null); // { rowIndex, field }
  const [editValue, setEditValue] = useState("");

  // Refs
  const fileInputRef = useRef(null);

  // System Fields definition
  const systemFields = [
    { name: "name", label: "Product Name", required: true, desc: "Display name of product" },
    { name: "sku", label: "SKU (Code)", required: true, desc: "Unique item code" },
    { name: "price", label: "Selling Price", required: true, desc: "Retail price to customers" },
    { name: "qty", label: "Stock Quantity", required: false, desc: "Initial stock count (default: 0)" },
    { name: "purchasePrice", label: "Purchase Price", required: false, desc: "Cost price to shop (default: 0)" },
    { name: "category", label: "Category", required: false, desc: "Catalog category classification" },
    { name: "brand", label: "Brand", required: false, desc: "Manufacturer brand name" },
    { name: "barcodeValue", label: "Barcode (EAN-13/128)", required: false, desc: "Scannable barcode digits" },
    { name: "shelfLocation", label: "Shelf Location", required: false, desc: "Storage aisle/shelf spot" },
    { name: "uom", label: "UOM (Unit)", required: false, desc: "Item measure (e.g. Pcs, Box)" },
    { name: "description", label: "Description", required: false, desc: "Brief catalog details" },
    { name: "warranty", label: "Warranty", required: false, desc: "Warranty period" },
    { name: "supplier", label: "Supplier", required: false, desc: "Stock supplier source" }
  ];

  // CSV Template download helper
  const handleDownloadTemplate = () => {
    const headers = systemFields.map(f => f.name);
    const sampleData = [
      ["Rolex Cosmograph", "RLX-116500", "Watch", "Rolex", "32000", "8", "24000", "123456789055", "Vault B", "Pcs", "Luxury chronograph watch", "5 Years", "Supplier B (Luxury)"],
      ["Nike Pegasus 40", "NKE-4040", "Shoes", "Nike", "135", "25", "75", "987654321055", "Row 3 Shelf A", "Pcs", "Premium road running shoes", "None", "Generic Supplier"]
    ];
    const csvContent = [
      headers.join(","),
      ...sampleData.map(row => row.map(val => `"${val.replace(/"/g, '""')}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "smart_pos_products_template.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // CSV Parser implementation
  const parseCSV = (text) => {
    const lines = text.split(/\r?\n/);
    const result = [];
    let headers = [];

    if (lines.length > 0) {
      const parseLine = (line) => {
        const arr = [];
        let quote = false;
        let cell = "";
        for (let i = 0; i < line.length; i++) {
          const char = line[i];
          if (char === '"') {
            quote = !quote;
          } else if (char === ',' && !quote) {
            arr.push(cell);
            cell = "";
          } else {
            cell += char;
          }
        }
        arr.push(cell);
        return arr.map(c => c.trim());
      };

      headers = parseLine(lines[0]);

      for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        const values = parseLine(lines[i]);
        const row = {};
        headers.forEach((header, index) => {
          row[header] = values[index] || "";
        });
        result.push(row);
      }
    }
    return { headers, rows: result };
  };

  // JSON Parser
  const parseJSON = (text) => {
    try {
      const data = JSON.parse(text);
      if (Array.isArray(data) && data.length > 0) {
        const headers = Object.keys(data[0]);
        return { headers, rows: data };
      }
      return null;
    } catch (e) {
      return null;
    }
  };

  // Process selected file
  const handleFileProcess = (file) => {
    if (!file) return;
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      let parsed = null;

      if (file.name.endsWith(".json")) {
        parsed = parseJSON(text);
      } else {
        parsed = parseCSV(text);
      }

      if (parsed && parsed.headers.length > 0) {
        setFileData(parsed);
        autoMapFields(parsed.headers);
        setStep(2);
      } else {
        alert("Failed to parse file. Please upload a valid CSV or JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // Auto-map system fields to file headers based on matching names
  const autoMapFields = (fileHeaders) => {
    const mappings = {};
    systemFields.forEach(field => {
      // Find case-insensitive match
      const matchedHeader = fileHeaders.find(
        h => h.toLowerCase() === field.name.toLowerCase() ||
             h.toLowerCase().replace(/[\s_-]/g, "") === field.name.toLowerCase()
      );
      if (matchedHeader) {
        mappings[field.name] = matchedHeader;
      } else {
        mappings[field.name] = "";
      }
    });
    setFieldMappings(mappings);
  };

  // File drop/change actions
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileProcess(files[0]);
    }
  };

  const handleFileSelectChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      handleFileProcess(files[0]);
    }
  };

  // Trigger mapped rows construction
  const handleApplyMappings = () => {
    // Generate actual rows with system columns mapped
    const rows = fileData.rows.map((fileRow, index) => {
      const mappedRow = { id: index + 1 };
      systemFields.forEach(field => {
        const fileHeader = fieldMappings[field.name];
        let val = fileHeader ? fileRow[fileHeader] : "";
        mappedRow[field.name] = val;
      });
      return mappedRow;
    });

    setPreviewRows(rows);
    setStep(3);
  };

  // Validation Engine
  useEffect(() => {
    if (step !== 3) return;

    let errorCount = 0;
    let warningCount = 0;
    const validations = [];

    // Load current POS products from localStorage to check for duplicate SKUs
    let existingSkus = [];
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("smart_pos_products");
      if (saved) {
        existingSkus = JSON.parse(saved).map(p => p.sku.toUpperCase());
      }
    }

    // Keep track of SKUs within the current import batch to identify batch-level duplicates
    const batchSkus = {};

    previewRows.forEach((row, index) => {
      const rowVal = {};

      // 1. Validate Product Name
      if (!row.name || !row.name.trim()) {
        rowVal.name = { type: "error", msg: "Product Name is required" };
        errorCount++;
      }

      // 2. Validate SKU
      if (!row.sku || !row.sku.trim()) {
        rowVal.sku = { type: "error", msg: "SKU is required" };
        errorCount++;
      } else {
        const skuUpper = row.sku.trim().toUpperCase();
        if (existingSkus.includes(skuUpper)) {
          rowVal.sku = { type: "warning", msg: "SKU already exists in POS database. This will overwrite or create a duplicate." };
          warningCount++;
        }
        if (batchSkus[skuUpper]) {
          rowVal.sku = { type: "error", msg: "Duplicate SKU found in this import batch" };
          errorCount++;
        }
        batchSkus[skuUpper] = true;
      }

      // 3. Validate Prices
      const priceNum = parseFloat(row.price);
      if (isNaN(priceNum)) {
        rowVal.price = { type: "error", msg: "Price must be a valid number" };
        errorCount++;
      } else if (priceNum < 0) {
        rowVal.price = { type: "error", msg: "Price cannot be negative" };
        errorCount++;
      }

      const pPriceNum = parseFloat(row.purchasePrice);
      if (row.purchasePrice && isNaN(pPriceNum)) {
        rowVal.purchasePrice = { type: "error", msg: "Purchase price must be a number" };
        errorCount++;
      } else if (pPriceNum < 0) {
        rowVal.purchasePrice = { type: "error", msg: "Purchase price cannot be negative" };
        errorCount++;
      }

      // 4. Validate Stock Qty
      if (row.qty) {
        const qtyInt = parseInt(row.qty);
        if (isNaN(qtyInt) || qtyInt < 0) {
          rowVal.qty = { type: "error", msg: "Quantity must be a positive integer" };
          errorCount++;
        }
      }

      // 5. Category/Brand Warnings
      if (row.category && !categories.includes(row.category)) {
        rowVal.category = { type: "warning", msg: `"${row.category}" is not in system categories. It will be added.` };
        warningCount++;
      }
      if (row.brand && !brands.includes(row.brand)) {
        rowVal.brand = { type: "warning", msg: `"${row.brand}" is not in system brands. It will be added.` };
        warningCount++;
      }

      // 6. Barcode validation
      if (row.barcodeValue && !/^\d{8,14}$/.test(row.barcodeValue)) {
        rowVal.barcodeValue = { type: "warning", msg: "Barcode format is unusual (should be 8-14 digits)" };
        warningCount++;
      }

      validations[index] = rowVal;
    });

    setRowValidation(validations);
    setErrorsSummary({
      errors: errorCount,
      warnings: warningCount,
      isValid: errorCount === 0
    });
  }, [previewRows, step]);

  // Handle Double Click to edit
  const handleCellDoubleClick = (rowIndex, field, currentVal) => {
    setEditingCell({ rowIndex, field });
    setEditValue(currentVal || "");
  };

  // Save inline edits
  const handleCellSave = () => {
    if (!editingCell) return;
    const { rowIndex, field } = editingCell;
    setPreviewRows(prev => {
      const updated = [...prev];
      updated[rowIndex] = { ...updated[rowIndex], [field]: editValue };
      return updated;
    });
    setEditingCell(null);
  };

  const handleCellKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCellSave();
    } else if (e.key === "Escape") {
      setEditingCell(null);
    }
  };

  // Run Import Simulator
  const handleExecuteImport = () => {
    if (!errorsSummary.isValid) {
      alert("Please fix all red validation errors before importing.");
      return;
    }

    setIsImporting(true);
    setStep(4);
    setImportProgress(10);
    setImportLogs(["Initializing import processor...", "Reading staging records..."]);

    setTimeout(() => {
      setImportProgress(40);
      setImportLogs(prev => [...prev, `Found ${previewRows.length} valid product rows.`, "Checking SKU conflicts..."]);
    }, 800);

    setTimeout(() => {
      setImportProgress(75);
      setImportLogs(prev => [...prev, "Writing new records to localStorage database...", "Applying category structure..."]);
      
      // Fetch current database products
      let dbProducts = [];
      const saved = localStorage.getItem("smart_pos_products");
      if (saved) {
        dbProducts = JSON.parse(saved);
      }

      // Prepare imported rows
      const newProducts = previewRows.map((row, idx) => {
        const qtyNum = parseInt(row.qty) || 0;
        const alertNum = parseInt(row.alertThreshold) || 5;
        let status = "In Stock";
        if (qtyNum === 0) status = "Out of Stock";
        else if (qtyNum <= alertNum) status = "Low Stock";

        return {
          id: Date.now() + idx,
          name: row.name,
          sku: row.sku.trim().toUpperCase(),
          category: row.category || "Accessories",
          brand: row.brand || "Generic",
          price: parseFloat(row.price) || 0,
          qty: qtyNum,
          status: status,
          description: row.description || "",
          purchasePrice: parseFloat(row.purchasePrice) || 0,
          taxRate: row.taxRate || "10",
          alertThreshold: alertNum,
          shelfLocation: row.shelfLocation || "",
          barcodeType: row.barcodeValue ? (row.barcodeValue.length === 13 ? "EAN-13" : "Code128") : "Code128",
          barcodeValue: row.barcodeValue || Math.floor(100000000000 + Math.random() * 900000000000).toString(),
          uom: row.uom || "Pcs",
          statusActive: true,
          expiryDate: "",
          batchNumber: "",
          warranty: row.warranty || "None",
          serialNumber: "",
          supplier: row.supplier || "Generic Supplier"
        };
      });

      // Avoid duplicate SKUs (Overwrite existing SKUs in state if found, or prepend)
      const finalProductMap = {};
      dbProducts.forEach(p => {
        finalProductMap[p.sku] = p;
      });
      newProducts.forEach(p => {
        finalProductMap[p.sku] = p; // this overrides if duplicate SKU, conforming to standard specs
      });

      const mergedList = Object.values(finalProductMap);
      localStorage.setItem("smart_pos_products", JSON.stringify(mergedList));
    }, 1800);

    setTimeout(() => {
      setImportProgress(100);
      setImportLogs(prev => [...prev, "Import process complete!", `Successfully added/updated ${previewRows.length} inventory products.`]);
      setIsImporting(false);
      setAlertMessage(`Successfully imported ${previewRows.length} products to Point of Sales database!`);
      setTimeout(() => setAlertMessage(""), 4000);
    }, 2800);
  };

  // Reset module
  const handleResetImport = () => {
    setFileData(null);
    setFieldMappings({});
    setPreviewRows([]);
    setRowValidation([]);
    setErrorsSummary({ errors: 0, warnings: 0, isValid: true });
    setStep(1);
    setFileName("");
    setImportProgress(0);
    setImportLogs([]);
  };

  return (
    <div className="import-view-container animate-fade-in">
      
      {/* Alert toast notification */}
      {alertMessage && (
        <div className="import-alert-toast animate-fade-in">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{alertMessage}</span>
        </div>
      )}

      {/* Step Progress Header Bar */}
      <div className="import-steps-header card-panel">
        <div className={`step-item ${step >= 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}>
          <div className="step-number">1</div>
          <span className="step-label">Upload File</span>
        </div>
        <div className="step-connector"></div>
        <div className={`step-item ${step >= 2 ? "active" : ""} ${step > 2 ? "completed" : ""}`}>
          <div className="step-number">2</div>
          <span className="step-label">Map Fields</span>
        </div>
        <div className="step-connector"></div>
        <div className={`step-item ${step >= 3 ? "active" : ""} ${step > 3 ? "completed" : ""}`}>
          <div className="step-number">3</div>
          <span className="step-label">Validate & Edit</span>
        </div>
        <div className="step-connector"></div>
        <div className={`step-item ${step >= 4 ? "active" : ""} ${step > 4 ? "completed" : ""}`}>
          <div className="step-number">4</div>
          <span className="step-label">Finish</span>
        </div>
      </div>

      {/* STEP 1: UPLOAD SCREEN */}
      {step === 1 && (
        <div className="import-card card-panel">
          <div className="import-header">
            <h2>Import Products</h2>
            <p>Load massive inventory items instantly using CSV or JSON spreadsheets</p>
          </div>

          <div 
            className={`upload-zone ${isDragOver ? "drag-over" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current && fileInputRef.current.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: "none" }}
              accept=".csv,.json"
              onChange={handleFileSelectChange}
            />
            <div className="upload-zone-content">
              <svg viewBox="0 0 24 24" className="upload-icon" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <h3>Drag and drop your spreadsheet here</h3>
              <p>Supports <strong>.csv</strong> or <strong>.json</strong> file extensions</p>
              <button type="button" className="btn-secondary select-file-btn">Browse Files</button>
            </div>
          </div>

          {/* Guidelines and templates */}
          <div className="import-guidelines-box">
            <div className="guidelines-header">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <h4>Important Guidelines for Importing Data</h4>
            </div>
            <ul>
              <li><strong>Product Name</strong> and <strong>SKU</strong> are strictly required fields.</li>
              <li>Columns do not need to match system names exactly. You can map custom columns in the next step.</li>
              <li>Ensure the prices (Selling & Purchase cost) are non-negative numeric formats.</li>
              <li>If the Brand or Category does not exist yet, the system will automatically create it.</li>
            </ul>
            <button type="button" className="download-template-link-btn" onClick={handleDownloadTemplate}>
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" style={{ marginRight: "0.4rem" }}>
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Sample CSV Template
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: FIELD MAPPING */}
      {step === 2 && (
        <div className="import-card card-panel">
          <div className="import-header">
            <h2>Map Spreadsheet Fields</h2>
            <p>Connect columns from your file (<strong>{fileName}</strong>) to system POS product fields</p>
          </div>

          <div className="mapping-grid-container">
            <table className="mapping-table">
              <thead>
                <tr>
                  <th>POS System Field</th>
                  <th>Requirement</th>
                  <th>Source Column in File</th>
                </tr>
              </thead>
              <tbody>
                {systemFields.map(field => (
                  <tr key={field.name}>
                    <td>
                      <div className="field-info-cell">
                        <span className="field-label-txt">{field.label}</span>
                        <span className="field-desc-txt">{field.desc}</span>
                      </div>
                    </td>
                    <td>
                      {field.required ? (
                        <span className="req-tag required">Required</span>
                      ) : (
                        <span className="req-tag optional">Optional</span>
                      )}
                    </td>
                    <td>
                      <select 
                        className="input-field select-field mapping-select"
                        value={fieldMappings[field.name] || ""}
                        onChange={(e) => setFieldMappings(prev => ({ ...prev, [field.name]: e.target.value }))}
                      >
                        <option value="">-- Skip Field / Ignore --</option>
                        {fileData.headers.map(header => (
                          <option key={header} value={header}>{header}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="form-actions-row border-top">
            <button type="button" className="btn-primary" onClick={handleApplyMappings}>
              Next: Validate Data
            </button>
            <button type="button" className="btn-secondary" onClick={handleResetImport}>
              Back
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: PREVIEW & EDIT & VALIDATE */}
      {step === 3 && (
        <div className="import-card card-panel preview-step-card">
          <div className="import-header-row">
            <div className="import-header">
              <h2>Validate and Edit Import Data</h2>
              <p>Double-click any cell to edit inline and correct validation errors before finalizing</p>
            </div>
            
            {/* Errors Summary badging */}
            <div className="validation-summary-badges">
              <div className={`summary-badge ${errorsSummary.errors > 0 ? "error-present" : "valid"}`}>
                <span className="badge-num">{errorsSummary.errors}</span>
                <span className="badge-lbl">Errors</span>
              </div>
              <div className="summary-badge warning">
                <span className="badge-num">{errorsSummary.warnings}</span>
                <span className="badge-lbl">Warnings</span>
              </div>
            </div>
          </div>

          {/* Staging Data Grid */}
          <div className="spreadsheet-preview-container">
            <table className="spreadsheet-table">
              <thead>
                <tr>
                  <th style={{ width: "40px", textAlign: "center" }}>#</th>
                  {systemFields.map(field => (
                    <th key={field.name}>
                      {field.label} {field.required && <span className="req-star">*</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewRows.map((row, rowIndex) => {
                  const validation = rowValidation[rowIndex] || {};
                  return (
                    <tr key={row.id}>
                      <td style={{ textAlign: "center", color: "var(--text-muted)", fontWeight: "700" }}>{rowIndex + 1}</td>
                      {systemFields.map(field => {
                        const cellVal = row[field.name];
                        const cellError = validation[field.name];
                        const isEditing = editingCell && editingCell.rowIndex === rowIndex && editingCell.field === field.name;

                        return (
                          <td 
                            key={field.name}
                            className={`preview-cell ${cellError ? cellError.type : ""} ${isEditing ? "editing" : ""}`}
                            onDoubleClick={() => handleCellDoubleClick(rowIndex, field.name, cellVal)}
                            title={cellError ? cellError.msg : "Double click to edit cell value"}
                          >
                            {isEditing ? (
                              <input 
                                type="text"
                                className="cell-inline-input"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onBlur={handleCellSave}
                                onKeyDown={handleCellKeyDown}
                                autoFocus
                              />
                            ) : (
                              <div className="cell-val-wrapper">
                                <span className="cell-val-txt">{cellVal === "" ? <em className="empty-val">empty</em> : cellVal}</span>
                                {cellError && (
                                  <span className={`cell-indicator ${cellError.type}`} title={cellError.msg}>
                                    !
                                  </span>
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="form-actions-row border-top">
            <button 
              type="button" 
              className="btn-primary" 
              onClick={handleExecuteImport}
              disabled={!errorsSummary.isValid}
            >
              Start Importing ({previewRows.length} Items)
            </button>
            <button type="button" className="btn-secondary" onClick={() => setStep(2)}>
              Back
            </button>
            <button type="button" className="btn-danger" onClick={handleResetImport} style={{ marginLeft: "auto" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: IMPORT SIMULATION / DONE */}
      {step === 4 && (
        <div className="import-card card-panel">
          <div className="import-header">
            <h2>{isImporting ? "Importing Records..." : "Import Completed Successfully!"}</h2>
            <p>{isImporting ? "Saving data records into POS storage" : "Your inventory products are loaded"}</p>
          </div>

          {/* Progress loader */}
          <div className="import-progress-box">
            <div className="progress-bar-track">
              <div 
                className="progress-bar-fill"
                style={{ width: `${importProgress}%` }}
              ></div>
            </div>
            <span className="progress-percentage-txt">{importProgress}%</span>
          </div>

          {/* Process logs Console */}
          <div className="import-logs-terminal">
            <div className="terminal-header">Import Process Audit Logs</div>
            <div className="terminal-body">
              {importLogs.map((log, idx) => (
                <div key={idx} className="terminal-row">
                  <span className="term-prompt">&gt;</span>
                  <span className="term-log">{log}</span>
                </div>
              ))}
            </div>
          </div>

          {!isImporting && (
            <div className="form-actions-row border-top" style={{ justifyContent: "center" }}>
              <button type="button" className="btn-primary" onClick={handleResetImport}>
                Import Another File
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
}
