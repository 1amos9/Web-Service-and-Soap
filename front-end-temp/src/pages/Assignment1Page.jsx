import axios from "axios";
import { useEffect, useState } from "react";

const Assignment1Page = () => {
  const [rows, setRows] = useState([]);
  const [editingCell, setEditingCell] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [selectedRow, setSelectedRow] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [serverError, setServerError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmSave, setConfirmSave] = useState(false);
  const [copiedCell, setCopiedCell] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setServerError(false);
        const response = await axios.get("http://localhost:3000/assignment1");
        setRows(response.data);
      } catch (err) {
        setServerError(true);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const startEdit = (rowIndex, field, currentValue) => {
    setEditingCell({ rowIndex, field });
    setEditValue(currentValue || "");
    setConfirmSave(false);
    setMessage({ text: "", type: "" });
  };

  const saveEdit = async () => {
    if (!confirmSave) {
      setConfirmSave(true);
      return;
    }
    if (!editingCell) return;
    setIsSaving(true);
    const { rowIndex, field } = editingCell;
    const updatedRows = [...rows];
    updatedRows[rowIndex] = { ...updatedRows[rowIndex], [field]: editValue };

    await axios.put(`http://localhost:3000/assignment1/${rowIndex}`, {
      Answer: updatedRows[rowIndex].Answer,
      Resources: updatedRows[rowIndex].Resources,
    });

    setRows(updatedRows);
    setEditingCell(null);
    setEditValue("");
    setIsSaving(false);
    setConfirmSave(false);
    setMessage({ text: "Saved successfully!", type: "success" });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const cancelEdit = () => {
    setEditingCell(null);
    setEditValue("");
    setConfirmSave(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") cancelEdit();
    if (e.key === "Enter" && e.ctrlKey) saveEdit();
  };

  const copyToClipboard = (text, cellId) => {
    navigator.clipboard.writeText(text || "");
    setCopiedCell(cellId);
    setTimeout(() => setCopiedCell(null), 2000);
  };

  const renderEditableCell = (rowIndex, field, value) => {
    const isEditing = editingCell?.rowIndex === rowIndex && editingCell?.field === field;
    const cellId = `${rowIndex}-${field}`;

    if (isEditing) {
      return (
        <td className="edit-cell">
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={5}
            autoFocus
          />
          <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
            {editValue.length} characters · Ctrl+Enter to save · Esc to cancel
          </div>
          <div className="edit-actions">
            <button
              className="btn btn-save"
              onClick={saveEdit}
              disabled={isSaving}
              style={{ background: confirmSave ? "#dc2626" : "" }}
            >
              {isSaving ? "Saving..." : confirmSave ? "Confirm Save?" : "Save"}
            </button>
            <button className="btn btn-cancel" onClick={cancelEdit}>Cancel</button>
          </div>
        </td>
      );
    }

    return (
      <td
        className="editable"
        onClick={() => startEdit(rowIndex, field, value)}
        title="Click to edit"
        style={{ position: "relative" }}
      >
        <div style={{ paddingRight: "24px" }}>{value}</div>
        {field === "Resources" && (
          <button
            onClick={(e) => { e.stopPropagation(); copyToClipboard(value, cellId); }}
            title="Copy to clipboard"
            style={{
              position: "absolute", top: "6px", right: "6px",
              background: copiedCell === cellId ? "#d1fae5" : "#f1f5f9",
              border: "1px solid #e2e8f0", borderRadius: "4px",
              padding: "2px 6px", fontSize: "11px", cursor: "pointer",
              color: copiedCell === cellId ? "#065f46" : "#64748b",
            }}
          >
            {copiedCell === cellId ? "✓ Copied" : "Copy"}
          </button>
        )}
      </td>
    );
  };

  // Filter rows based on search term
  const filteredRows = rows.filter((row) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      String(row.No || "").toLowerCase().includes(term) ||
      String(row.Title || "").toLowerCase().includes(term) ||
      String(row.Subtitle || "").toLowerCase().includes(term) ||
      String(row["Sub-subtitle"] || "").toLowerCase().includes(term) ||
      String(row.Answer || "").toLowerCase().includes(term) ||
      String(row.Resources || "").toLowerCase().includes(term)
    );
  });

  const groupedRows = [];
  for (let i = 0; i < filteredRows.length; i += 2) {
    const originalFirstIndex = rows.indexOf(filteredRows[i]);
    const originalSecondIndex = filteredRows[i + 1] ? rows.indexOf(filteredRows[i + 1]) : null;
    groupedRows.push({
      first: filteredRows[i],
      second: filteredRows[i + 1],
      firstIndex: originalFirstIndex,
      secondIndex: originalSecondIndex,
    });
  }

  const getRowStyle = (rowIndex, isEven) => ({
    backgroundColor:
      selectedRow === rowIndex
        ? "#dbeafe"
        : isEven
        ? "#f8faff"
        : "#ffffff",
    cursor: "pointer",
    transition: "background-color 0.2s ease",
  });

  // Loading skeleton
  if (isLoading) {
    return (
      <div>
        <div className="page-header">
          <h1>Assignment 1</h1>
          <p>Loading data from Backend Service One...</p>
        </div>
        <div className="table-wrapper" style={{ marginTop: "16px" }}>
          <table>
            <thead>
              <tr>
                {["No", "Title", "Subtitle", "Sub-subtitle", "Answer", "Resources"].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(6)].map((_, i) => (
                <tr key={i}>
                  {[...Array(6)].map((_, j) => (
                    <td key={j}>
                      <div style={{
                        height: "14px", borderRadius: "4px",
                        background: "linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%)",
                        backgroundSize: "200% 100%",
                        animation: "shimmer 1.4s infinite",
                        width: j === 0 ? "30px" : "100%",
                      }} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <style>{`
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}</style>
      </div>
    );
  }

  // Server offline error
  if (serverError) {
    return (
      <div>
        <div className="page-header">
          <h1>Assignment 1</h1>
        </div>
        <div style={{
          background: "#fee2e2", border: "1px solid #fca5a5",
          borderRadius: "10px", padding: "28px 32px", maxWidth: "520px",
        }}>
          <div style={{ fontSize: "32px", marginBottom: "10px" }}>⚠️</div>
          <h3 style={{ color: "#991b1b", margin: "0 0 8px" }}>Cannot connect to Backend One</h3>
          <p style={{ color: "#7f1d1d", fontSize: "14px", margin: "0 0 16px" }}>
            The server on port 3000 is not responding. Make sure backend-one is running.
          </p>
          <p style={{ color: "#7f1d1d", fontSize: "13px", margin: "0 0 16px" }}>
            Open a terminal in the <strong>backend-one</strong> folder and run:
          </p>
          <code style={{
            display: "block", background: "#fef2f2", border: "1px solid #fca5a5",
            borderRadius: "6px", padding: "10px 14px", fontSize: "13px", color: "#991b1b",
          }}>
            node index.js
          </code>
          <button
            className="btn btn-save"
            style={{ marginTop: "16px" }}
            onClick={() => { setServerError(false); setIsLoading(true); window.location.reload(); }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Assignment 1</h1>
        <p>Web Services and Service-Oriented Architecture &mdash; click Answer or Resources to edit</p>
      </div>

      {message.text && (
        <div className={`alert ${message.type === "success" ? "alert-success" : "alert-error"}`}>
          {message.text}
        </div>
      )}

      {/* Search bar and row count */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "16px 0 10px" }}>
        <input
          type="text"
          placeholder="Search any column..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "8px 14px", fontSize: "14px", border: "2px solid #dde4f0",
            borderRadius: "8px", width: "280px", outline: "none",
            transition: "border-color 0.18s",
          }}
          onFocus={e => e.target.style.borderColor = "#1a56db"}
          onBlur={e => e.target.style.borderColor = "#dde4f0"}
        />
        <span style={{ fontSize: "13px", color: "#64748b" }}>
          Showing <strong>{filteredRows.length}</strong> of <strong>{rows.length}</strong> rows
        </span>
      </div>

      <div className="table-wrapper" style={{ maxHeight: "500px", overflowY: "auto" }}>
        <table>
          <thead style={{ position: "sticky", top: 0, zIndex: 1 }}>
            <tr>
              <th style={{ width: "44px" }}>No</th>
              <th style={{ width: "120px" }}>Title</th>
              <th style={{ width: "170px" }}>Subtitle</th>
              <th style={{ width: "140px" }}>Sub-subtitle</th>
              <th style={{ width: "180px" }}>Answer</th>
              <th style={{ width: "220px" }}>Resources</th>
            </tr>
          </thead>
          <tbody>
            {groupedRows.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: "center", color: "#94a3b8", padding: "32px" }}>
                  No rows match your search.
                </td>
              </tr>
            ) : (
              groupedRows.map((group, groupIndex) => (
                <>
                  <tr
                    key={`${groupIndex}-a`}
                    onClick={() => setSelectedRow(group.firstIndex)}
                    style={getRowStyle(group.firstIndex, groupIndex % 2 === 0)}
                  >
                    <td rowSpan={2} style={{ textAlign: "center", fontWeight: "700", color: "#0f2357" }}>
                      {group.first?.No ?? groupIndex + 1}
                    </td>
                    <td rowSpan={2} style={{ fontWeight: "600", color: "#1a56db" }}>
                      {group.first?.Title ?? ""}
                    </td>
                    <td>{group.first?.Subtitle}</td>
                    <td>{group.first?.["Sub-subtitle"]}</td>
                    {renderEditableCell(group.firstIndex, "Answer", group.first?.Answer)}
                    {renderEditableCell(group.firstIndex, "Resources", group.first?.Resources)}
                  </tr>
                  {group.second && (
                    <tr
                      key={`${groupIndex}-b`}
                      onClick={() => setSelectedRow(group.secondIndex)}
                      style={getRowStyle(group.secondIndex, groupIndex % 2 === 0)}
                    >
                      <td>{group.second?.Subtitle}</td>
                      <td>{group.second?.["Sub-subtitle"]}</td>
                      {renderEditableCell(group.secondIndex, "Answer", group.second?.Answer)}
                      {renderEditableCell(group.secondIndex, "Resources", group.second?.Resources)}
                    </tr>
                  )}
                </>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: "10px", fontSize: "12px", color: "#94a3b8" }}>
        Tip: Click a row to select it · Click Answer or Resources to edit · Ctrl+Enter to save · Esc to cancel
      </div>
    </div>
  );
};

export default Assignment1Page;