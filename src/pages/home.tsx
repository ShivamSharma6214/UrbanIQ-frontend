import { useMode } from "../contexts/ModeContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useState, useEffect } from "react";
import { listReports } from "../api";

interface Complaint {
  id: number;
  title: string;
  location: string;
  status: string;
  created_at: string;
  complaint_type: string;
  user?: { id: number };
  assigned_department?: { id: number; name: string } | null;
}

interface CitySpot {
  id: number;
  name: string;
  cuisine: string;
  location: string;
  rating: string;
  review: string;
}

export default function Home() {
  const { setMode, showWelcomeModal } = useMode();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [recentComplaints, setRecentComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    listReports(token)
      .then((data) => {
        const reports: Complaint[] = data.results || data || [];

        const filtered = (() => {
          if (!user) return [] as Complaint[];
          if (user.role === 'admin') return reports;
          if (user.role === 'authority') {
            const deptId = user.department?.id;
            return reports.filter(r => r.assigned_department?.id === deptId);
          }
          // citizen fallback
          return reports.filter(r => r.user?.id === user.id);
        })();

        setRecentComplaints(filtered.slice(0, 6));
      })
      .catch((err) => console.error('Failed to load reports:', err))
      .finally(() => setLoading(false));
  }, [token, user]);

  const getEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      'Road': '🕳️',
      'Garbage': '🗑️',
      'Electricity': '💡',
      'Water': '💧',
      'Other': '🔧'
    };
    return emojis[type] || '📝';
  };

  const getTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  const handleReportClick = (id: number) => {
    if (!user) return;
    // Admin/Authority → action page; Citizen → read-only view
    navigate(`/report-action/${id}`);
  };

  const citySpots: CitySpot[] = [
    { id: 1, name: "The Hidden Café", cuisine: "Local Fusion", location: "Old Town", rating: "4.8", review: "Authentic local flavors with a modern twist" },
    { id: 2, name: "Street Art Gallery", cuisine: "Cultural Spot", location: "Arts District", rating: "4.9", review: "Amazing murals and local artist showcases" },
    { id: 3, name: "Night Market", cuisine: "Street Food", location: "Downtown", rating: "4.7", review: "Best place to experience local nightlife" },
  ];

  const handleModeSelection = (mode: "resident" | "visitor" | "casual") => {
    setMode(mode);
    navigate(`/${mode}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      {/* Partition line removed */}

      {/* Welcome Modal */}
      {showWelcomeModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-[var(--bg-surface)] rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-[var(--border-default)]">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] mb-2 sm:mb-4 tracking-tight">
                Welcome to UrbanIQ
              </h2>
              <p className="text-lg sm:text-xl text-[var(--text-secondary)]">
                How would you like to use our platform today?
              </p>
            </div>

            <div className="space-y-4">
              {[
                { mode: "resident", emoji: "🏠", title: "Resident / Complaint", description: "Submit complaints and track city issues" },
                { mode: "visitor", emoji: "🗺️", title: "Visitor / Tourist", description: "Discover authentic spots and city guides" },
                { mode: "casual", emoji: "🎭", title: "Casual / Fun Mode", description: "Browse complaints and city content for fun" },
              ].map((item) => (
                <button
                  key={item.mode}
                  onClick={() => handleModeSelection(item.mode as any)}
                  className="w-full p-4 sm:p-6 rounded-xl border border-[var(--border-default)]
                             bg-[var(--bg-main)] text-[var(--text-primary)]
                             hover:bg-[var(--accent-primary)] hover:text-white
                             transition-all duration-300 text-left flex items-center space-x-4"
                >
                  <div className="text-3xl sm:text-4xl">{item.emoji}</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold">{item.title}</h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)]">{item.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-[var(--bg-main)] px-4 sm:px-6">
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[var(--text-primary)] mb-4 tracking-tight">
            UrbanIQ — Your Voice, Your City
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] mb-6 sm:mb-8">
            Report issues, discover authentic spots, and stay ahead with smart city alerts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/report')}
              className="bg-[var(--accent-primary)] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition">
              Report an Issue
            </button>
            <button className="bg-[var(--accent-primary)] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition">
              Explore City
            </button>
          </div>
        </div>
      </section>

      {/* Complaints Section */}
      <section className="py-12 sm:py-16 border-t border-[var(--border-default)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] mb-2 sm:mb-4 tracking-tight">
              Recent Civic Reports
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              See what your neighbors are reporting and join the conversation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {loading ? (
              <div className="col-span-full text-center py-12 text-[var(--text-secondary)]">
                Loading reports...
              </div>
            ) : recentComplaints.length === 0 ? (
              <div className="col-span-full text-center py-12 text-[var(--text-secondary)]">
                No reports yet
              </div>
            ) : (
              recentComplaints.map((complaint) => (
                <div 
                  key={complaint.id} 
                  onClick={() => handleReportClick(complaint.id)}
                  className={`bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-4 sm:p-6 hover:shadow-xl transition-all duration-300 ${
                    user && (user.role === 'admin' || user.role === 'authority') ? 'cursor-pointer' : ''
                  }`}
                >
                  <div className="flex items-center mb-4">
                    <div className="text-2xl sm:text-3xl mr-3 sm:mr-4">{getEmoji(complaint.complaint_type)}</div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)]">{complaint.title}</h3>
                      <p className="text-sm sm:text-base text-[var(--text-secondary)]">{complaint.location || 'No location'}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className={`px-2 py-1 rounded-full font-semibold ${
                      complaint.status === "resolved" ? "bg-green-900/30 text-green-300 border border-green-800" :
                      complaint.status === "in_progress" ? "bg-blue-900/30 text-blue-300 border border-blue-800" :
                      "bg-red-900/30 text-red-300 border border-red-800"
                    }`}>
                      {complaint.status === 'in_progress' ? 'In Review' : 
                       complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}
                    </span>
                    <span className="text-[var(--text-secondary)]">{getTimeAgo(complaint.created_at)}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="text-center">
            <button 
              onClick={() => navigate('/report')}
              className="bg-[var(--accent-primary)] text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition">
              Report Your Issue
            </button>
          </div>
        </div>
      </section>

      {/* City Guide Section */}
      <section className="py-12 sm:py-16 border-t border-[var(--border-default)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] mb-2 sm:mb-4 tracking-tight">
              Discover Authentic City Spots
            </h2>
            <p className="text-base sm:text-lg text-[var(--text-secondary)]">
              For foreigners & locals who want authentic city experiences
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {citySpots.map((spot) => (
              <div key={spot.id} className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-4 sm:p-6
                                          hover:shadow-xl transition-all duration-300">
                <div className="mb-4">
                  <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] mb-1">{spot.name}</h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] font-medium">{spot.cuisine} • {spot.location}</p>
                </div>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] mb-4 italic">"{spot.review}"</p>
                <div className="flex justify-between items-center text-sm sm:text-base">
                  <div className="flex items-center">
                    <span className="text-yellow-500">⭐</span>
                    <span className="ml-1 font-semibold text-[var(--text-primary)]">{spot.rating}</span>
                  </div>
                  <button
                    onClick={() => navigate('/explore')}
                    className="text-[var(--accent-primary)] font-medium hover:opacity-80 transition text-sm sm:text-base"
                  >
                    Explore on Map →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
