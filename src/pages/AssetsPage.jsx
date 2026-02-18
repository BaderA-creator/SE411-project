import { useMemo, useState } from "react";
import AssetForm from "../components/AssetForm";
import AssetTable from "../components/AssetTable";

const initialAssets = [
  { id: 1, name: "Dell Latitude 5420", serial: "DL-5420-001", status: "Available", assignedTo: "" },
  { id: 2, name: "MacBook Pro 14", serial: "MBP14-778", status: "Assigned", assignedTo: "Faisal" },
  { id: 3, name: "HP EliteBook 840", serial: "HP-840-223", status: "Available", assignedTo: "" },
  { id: 4, name: "Lenovo ThinkPad X1", serial: "TPX1-998", status: "In Repair", assignedTo: "" },
  { id: 5, name: "Asus ZenBook 13", serial: "AZ13-456", status: "Assigned", assignedTo: "Ahmed" },
  { id: 6, name: "Microsoft Surface Laptop 5", serial: "SL5-889", status: "Available", assignedTo: "" },
];

export default function AssetsPage() {
  const [assets, setAssets] = useState(initialAssets);
  const [editingAsset, setEditingAsset] = useState(null);

  const nextId = useMemo(() => {
    const maxId = assets.reduce((m, a) => Math.max(m, a.id), 0);
    return maxId + 1;
  }, [assets]);

  function handleAdd(asset) {
    setAssets((prev) => [...prev, { ...asset, id: nextId }]);
  }

  function handleDelete(id) {
    setAssets((prev) => prev.filter((a) => a.id !== id));
    if (editingAsset && editingAsset.id === id) setEditingAsset(null);
  }

  function handleEditClick(asset) {
    setEditingAsset(asset);
  }

  function handleUpdate(updated) {
    setAssets((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    setEditingAsset(null);
  }

  function handleCancelEdit() {
    setEditingAsset(null);
  }

  return (
    <div>
      <h2>Computer Assets</h2>

      <AssetForm
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        editingAsset={editingAsset}
        onCancelEdit={handleCancelEdit}
      />

      <AssetTable assets={assets} onDelete={handleDelete} onEdit={handleEditClick} />
    </div>
  );
}
