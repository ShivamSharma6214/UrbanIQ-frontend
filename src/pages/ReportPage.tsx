// src/pages/ReportPage.tsx
import React, { useEffect, useState } from "react";
import { createReport, listDepartments } from "../api";
import InteractiveMap from "../components/InteractiveMap";
import type { ChangeEvent, FormEvent } from "react";

const ReportPage: React.FC = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [locationCoords, setLocationCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [initialMapPosition, setInitialMapPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [showMap, setShowMap] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [departments, setDepartments] = useState<Array<{ id: number; name: string }>>([]);
  const [selectedDepartmentId, setSelectedDepartmentId] = useState<string>("");
  const DEFAULT_CENTER = { lat: 20.5937, lng: 78.9629 };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;
    listDepartments(token)
      .then((res) => {
        if (Array.isArray(res)) setDepartments(res);
        else if (Array.isArray(res?.results)) setDepartments(res.results);
      })
      .catch((err) => console.warn("Failed to load departments", err));
  }, []);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setImages(Array.from(e.target.files));
  };

  const handleVideoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setVideo(e.target.files[0]);
  };

  const handleLocationChange = (lat: number, lng: number) => {
    setLocationCoords({ lat, lng });
    setLocation(`${lat},${lng}`);
  };

  const handleAddLocationClick = () => {
    setShowMap(true);

    if (!("geolocation" in navigator)) {
      setInitialMapPosition(locationCoords ?? DEFAULT_CENTER);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setInitialMapPosition(coords);
        handleLocationChange(coords.lat, coords.lng);
      },
      () => {
        // Permission denied or error: fall back to default center
        setInitialMapPosition(locationCoords ?? DEFAULT_CENTER);
      }
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!selectedDepartmentId) {
      setMessage("Please select a department before submitting.");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("location", location);
    formData.append("assigned_department_id", selectedDepartmentId);
    images.forEach((img) => formData.append("images", img));
    if (video) formData.append("video", video);

    // Debug: log payload entries for verification
    const debugEntries: Array<{ key: string; value: string }> = [];
    for (const [key, value] of formData.entries()) {
      if (value instanceof File) {
        debugEntries.push({ key, value: `File(name=${value.name}, type=${value.type}, size=${value.size})` });
      } else {
        debugEntries.push({ key, value: String(value) });
      }
    }
    console.log("Report payload entries:", debugEntries);

    try {
      const token = localStorage.getItem("token"); // JWT from login
      if (!token) {
        setMessage("Please login first to submit a report.");
        setLoading(false);
        return;
      }

      console.log("Submitting report with title:", title);
      const data = await createReport(token, formData);
      console.log("Response from server:", data);
      
      if (data && (data.success || data.id)) {
        setMessage("Report submitted successfully!");
        setTitle("");
        setDescription("");
        setLocation("");
        setLocationCoords(null);
        setInitialMapPosition(null);
        setShowMap(false);
        setImages([]);
        setVideo(null);
        setSelectedDepartmentId("");
      } else {
        // Keep user-facing error minimal; detailed data already in console
        setMessage("Oops! We hit an error. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      // Minimal line on page; details only in console
      setMessage("Oops! We got an error incoming.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-[var(--bg-surface)] border-b border-[var(--border-default)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] mb-6 tracking-tight">
            📝 Submit an Issue Report
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto">
            Help improve your city by reporting infrastructure issues, safety concerns, or other problems.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-[var(--bg-main)]">
        <div className="max-w-2xl mx-auto px-6">
          <div className="bg-[var(--bg-surface)] rounded-lg shadow-lg p-8 border border-[var(--border-default)]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Issue Title *
                </label>
                <input
                  type="text"
                  placeholder="Brief description of the issue"
                  value={title}
                  required
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-default)]
                             bg-[var(--bg-main)] text-[var(--text-primary)] placeholder-[var(--text-muted)]
                             focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Detailed Description *
                </label>
                <textarea
                  placeholder="Provide detailed information about the issue..."
                  value={description}
                  required
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-default)]
                             bg-[var(--bg-main)] text-[var(--text-primary)] placeholder-[var(--text-muted)]
                             focus:border-[var(--accent-primary)] focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Department */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Department *
                </label>
                <select
                  value={selectedDepartmentId}
                  onChange={(e) => setSelectedDepartmentId(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-default)]
                             bg-[var(--bg-main)] text-[var(--text-primary)]
                             focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                >
                  <option value="" disabled className="bg-[var(--bg-main)] text-[var(--text-primary)]">
                    {departments.length ? "Select a department" : "Loading departments..."}
                  </option>
                  {departments.map((d) => (
                    <option key={d.id} value={String(d.id)} className="bg-[var(--bg-main)] text-[var(--text-primary)]">
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  Location (Optional)
                </label>
                <button
                  type="button"
                  onClick={handleAddLocationClick}
                  className="w-full bg-[var(--accent-primary)] text-white
                             px-4 py-3 rounded-lg font-medium hover:opacity-90 transition focus:outline-none"
                >
                  Add Location
                </button>

                {showMap && (
                  <div className="mt-4 h-96">
                    <InteractiveMap
                      initialPosition={initialMapPosition}
                      onLocationChange={handleLocationChange}
                      className="w-full h-full rounded-lg overflow-hidden"
                    />
                  </div>
                )}

                {locationCoords && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    Selected: {locationCoords.lat.toFixed(5)}, {locationCoords.lng.toFixed(5)}
                  </p>
                )}
              </div>

              {/* Images */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  📸 Photos (Multiple allowed)
                </label>
                <input 
                  type="file" 
                  accept="image/*" 
                  multiple 
                  onChange={handleImageChange}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-default)]
                             bg-[var(--bg-main)] text-[var(--text-primary)]
                             focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                />
                {images.length > 0 && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    {images.length} image(s) selected
                  </p>
                )}
              </div>

              {/* Video */}
              <div>
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  🎥 Video (Optional)
                </label>
                <input 
                  type="file" 
                  accept="video/*" 
                  onChange={handleVideoChange}
                  className="w-full px-4 py-3 rounded-lg border border-[var(--border-default)]
                             bg-[var(--bg-main)] text-[var(--text-primary)]
                             focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                />
                {video && (
                  <p className="mt-2 text-xs text-[var(--text-muted)]">
                    Video selected: {video.name}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[var(--accent-primary)] text-white 
                           px-8 py-4 rounded-lg font-medium text-base hover:opacity-90 transition
                           disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
              >
                {loading ? "Submitting..." : "Submit Report"}
              </button>

              {/* Message */}
              {message && (
                <div className={`p-4 rounded-lg text-center text-sm font-medium ${
                  message.includes("success") 
                    ? "bg-[var(--accent-success)]/10 text-[var(--accent-success)] border border-[var(--accent-success)]/30"
                    : "bg-[var(--accent-danger)]/10 text-[var(--accent-danger)] border border-[var(--accent-danger)]/30"
                }`}>
                  {message}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReportPage;
