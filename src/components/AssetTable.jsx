export default function AssetTable({ assets, onDelete, onEdit }) {
  if (assets.length === 0) return <p>No assets yet.</p>;

  return (
    <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Serial</th>
          <th>Status</th>
          <th>Assigned To</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {assets.map((a) => (
          <tr key={a.id}>
            <td>{a.id}</td>
            <td>{a.name}</td>
            <td>{a.serial}</td>
            <td>{a.status}</td>
            <td>{a.assignedTo || "-"}</td>
            <td>
              <button onClick={() => onEdit(a)} style={{ marginRight: 8 }}>
                Edit
              </button>
              <button onClick={() => onDelete(a.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
