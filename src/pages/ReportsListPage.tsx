// src/pages/ReportsListPage.tsx
import React, { useState, useEffect } from "react";
import { listReportsPaginated } from "../api";

interface Report {
  id: number;
  title: string;
  description: string;
  location?: string | null;
  imageUrls?: string[];
  videoUrl?: string | null;
  created_at: string;
  user: { email: string };
  status?: string;
}

const ReportsListPage: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async (p = page) => {
    try {
      setLoading(true);
      const data = await listReportsPaginated(p, 6);
      setReports(data.results || []);
      setTotalPages(data.total_pages || 1);
      setPage(data.page || p);
    } catch (err) {
      console.error(err);
      setError("Failed to load reports");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Loading reports...</div>;
  if (error) return <div style={{ padding: 20 }}>{error}</div>;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
      <h1>Issue Reports</h1>
      {reports.length === 0 ? (
        <p>No reports yet.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {reports.map((report) => (
            <div
              key={report.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: 8,
                padding: 16,
                backgroundColor: "#f9f9f9",
              }}
            >
              <h2>{report.title}</h2>
              <p>{report.description}</p>
              {report.location && <p><strong>Location:</strong> {report.location}</p>}
              <p><strong>By:</strong> {report.user.email}</p>
              <p><strong>Date:</strong> {new Date(report.created_at).toLocaleString()}</p>
              {report.status && <p><strong>Status:</strong> {report.status}</p>}

              {report.imageUrls && report.imageUrls.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <strong>Images:</strong>
                  <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                    {report.imageUrls.map((url, idx) => (
                      <img
                        key={idx}
                        src={url}
                        alt={`Report image ${idx + 1}`}
                        style={{ maxWidth: 150, maxHeight: 150, borderRadius: 4 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {report.videoUrl && (
                <div style={{ marginTop: 12 }}>
                  <strong>Video:</strong>
                  <video
                    src={report.videoUrl || ""}
                    controls
                    style={{ maxWidth: 400, marginTop: 8 }}
                  />
                </div>
              )}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
            <button disabled={page<=1} onClick={()=>fetchReports(page-1)}>Prev</button>
            <span>Page {page} / {totalPages}</span>
            <button disabled={page>=totalPages} onClick={()=>fetchReports(page+1)}>Next</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsListPage;
