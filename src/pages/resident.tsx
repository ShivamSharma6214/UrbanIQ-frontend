import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Resident() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();
  
  const complaintCategories = [
    { id: "all", name: "All Issues", icon: "📋" },
    { id: "infrastructure", name: "Infrastructure", icon: "🛠️" },
    { id: "safety", name: "Safety", icon: "🚨" },
    { id: "environment", name: "Environment", icon: "🌱" },
    { id: "transportation", name: "Transportation", icon: "🚗" }
  ];

  const recentComplaints = [
    {
      id: 1,
      title: "Pothole on Main Street",
      location: "Downtown District",
      status: "In Review",
      category: "infrastructure",
      thumbnail: "🕳️",
      time: "2 hours ago",
      description: "Large pothole causing traffic issues and potential vehicle damage"
    },
    {
      id: 2,
      title: "Broken Streetlight",
      location: "Central Park Area",
      status: "Pending",
      category: "safety",
      thumbnail: "💡",
      time: "5 hours ago",
      description: "Streetlight not working, creating safety concerns at night"
    },
    {
      id: 3,
      title: "Garbage Collection Issue",
      location: "Residential Zone",
      status: "Resolved",
      category: "environment",
      thumbnail: "🗑️",
      time: "1 day ago",
      description: "Garbage not collected on scheduled day"
    },
    {
      id: 4,
      title: "Traffic Signal Malfunction",
      location: "Highway Intersection",
      status: "In Review",
      category: "transportation",
      thumbnail: "🚦",
      time: "3 hours ago",
      description: "Traffic light stuck on red, causing major traffic backup"
    }
  ];

  const filteredComplaints = selectedCategory === "all" 
    ? recentComplaints 
    : recentComplaints.filter(complaint => complaint.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] py-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 mt-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-semibold text-[var(--text-primary)] mb-4 tracking-tight">
            🏠 Resident Dashboard
          </h1>
          <p className="text-xl text-[var(--text-secondary)]">
            Submit complaints and track city issues in your neighborhood
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: "📝", title: "Submit Complaint", desc: "Report infrastructure issues, safety concerns, or other problems", btn: "Report Issue", action: "report" },
            { icon: "📊", title: "Track Progress", desc: "Monitor the status of your submitted complaints", btn: "View Reports", action: "reports" },
            { icon: "🗺️", title: "Neighborhood Map", desc: "See all reported issues in your area on an interactive map", btn: "View Map", action: "map" }
          ].map((card, index) => (
            <div key={index} className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 shadow-lg text-center">
              <div className="text-4xl mb-4">{card.icon}</div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">{card.title}</h3>
              <p className="text-[var(--text-secondary)] mb-4">{card.desc}</p>
              <button 
                onClick={() => {
                  if (card.action === 'report') navigate('/report');
                  else if (card.action === 'reports') navigate('/reports');
                  // map action can be added later
                }}
                className="bg-[var(--accent-primary)] text-white
                               px-6 py-3 rounded-lg font-semibold 
                               hover:opacity-90
                               transition focus:outline-none border-0">
                {card.btn}
              </button>
            </div>
          ))}
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-4">
            Filter by Category
          </h2>
          <div className="flex flex-wrap gap-3">
            {complaintCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300
                  ${selectedCategory === category.id
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-surface)] border border-[var(--border-default)] text-[var(--text-primary)] hover:bg-[var(--accent-primary)]/20'
                  }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Complaints */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">
            Recent Complaints in Your Area
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredComplaints.map((complaint) => (
              <div key={complaint.id} className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-6
                                              hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{complaint.thumbnail}</div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-primary)]">{complaint.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)]">{complaint.location}</p>
                  </div>
                </div>
                
                <p className="text-sm text-[var(--text-secondary)] mb-4">
                  {complaint.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    complaint.status === 'Resolved' ? 'bg-green-900/30 text-green-300 border border-green-800' :
                    complaint.status === 'In Review' ? 'bg-blue-900/30 text-blue-300 border border-blue-800' :
                    'bg-red-900/30 text-red-300 border border-red-800'
                  }`}>
                    {complaint.status}
                  </span>
                  <span className="text-xs text-[var(--text-secondary)]">{complaint.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-8 mb-10">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">
            Your Neighborhood Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-semibold text-[var(--accent-primary)] mb-2">12</div>
              <div className="text-[var(--text-secondary)]">Total Reports</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-green-400 mb-2">8</div>
              <div className="text-[var(--text-secondary)]">Resolved</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-blue-400 mb-2">3</div>
              <div className="text-[var(--text-secondary)]">In Review</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-semibold text-red-400 mb-2">1</div>
              <div className="text-[var(--text-secondary)]">Pending</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
