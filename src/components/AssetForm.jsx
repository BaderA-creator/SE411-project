import { useEffect, useState } from "react";

const emptyForm = { name: "", serial: "", status: "Available", assignedTo: "" };

export default function AssetForm({ onAdd, onUpdate, editingAsset, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingAsset) setForm(editingAsset);
    else setForm(emptyForm);
  }, [editingAsset]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name.trim() || !form.serial.trim()) {
      alert("Please enter Name and Serial.");
      return;
    }

    if (editingAsset) onUpdate(form);
    else onAdd(form);

    setForm(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 16, padding: 12, border: "1px solid #ddd" }}>
      <h3>{editingAsset ? "Edit Asset" : "Add Asset"}</h3>

      <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input
          name="name"
          placeholder="Computer name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="serial"
          placeholder="Serial number"
          value={form.serial}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Available">Available</option>
          <option value="Assigned">Assigned</option>
          <option value="In Repair">In Repair</option>
        </select>

        <input
          name="assignedTo"
          placeholder="Assigned to (optional)"
          value={form.assignedTo}
          onChange={handleChange}
        />

        <div style={{ display: "flex", gap: 8 }}>
          <button type="submit">{editingAsset ? "Save" : "Add"}</button>
          {editingAsset && (
            <button type="button" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
