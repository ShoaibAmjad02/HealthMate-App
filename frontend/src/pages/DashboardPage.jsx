import { useEffect, useState } from "react";
import axios from "axios";

export default function DashboardPage() {
  const [uploads, setUploads] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/reports/dashboard")
      .then((res) => setUploads(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Uploaded Reports (Timeline)</h2>
      <ul>
        {uploads.map((u) => (
          <li key={u._id}>
            <strong>{u.fileType}</strong> —{" "}
            <a href={u.fileUrl} target="_blank" rel="noreferrer">
              View File
            </a>{" "}
            ({new Date(u.uploadedAt).toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
}
