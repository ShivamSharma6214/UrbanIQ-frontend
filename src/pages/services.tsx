

import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[var(--bg-main)] pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-[var(--bg-surface)] border-b border-[var(--border-default)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] mb-6 tracking-tight">
            Our Services: Designed for Every Citizen and City
          </h1>
          <p className="text-xl text-[var(--text-secondary)] max-w-3xl mx-auto">
            Comprehensive solutions that empower citizens, assist officials, and enhance urban living for everyone.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Citizen Complaint Portal */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🧱</div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Citizen Complaint Portal
                </h2>
              </div>
              <p className="text-[var(--text-secondary)] mb-6">
                Upload photos or videos of civic issues like potholes, damaged streetlights, or waste dumping.
                Your report is geo-tagged and forwarded to the right municipal authority automatically.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Photo Upload
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Geo-tagging
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Auto-routing
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => navigate('/report')}
                  className="bg-[var(--accent-primary)] text-white 
                             px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition text-sm">
                  📸 Upload Photo
                </button>
                <button 
                  onClick={() => navigate('/report')}
                  className="bg-[var(--accent-primary)] text-white 
                             px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition text-sm">
                  📍 Geo-tag Issue
                </button>
                <button 
                  onClick={() => navigate('/report')}
                  className="bg-[var(--accent-primary)] text-white 
                             px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition text-sm">
                  🚀 Auto-route
                </button>
              </div>
            </div>

            {/* AI City Watch */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🛰️</div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  AI City Watch
                </h2>
              </div>
              <p className="text-[var(--text-secondary)] mb-6">
                Our AI-driven system connects to local surveillance cameras to detect unusual events — from traffic jams to early warning for potential hazards — keeping both citizens and officials informed.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Real-time Monitoring
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Smart Alerts
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Traffic Analysis
                </span>
              </div>
            </div>

            {/* Live Progress Tracking */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">📈</div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Live Progress Tracking
                </h2>
              </div>
              <p className="text-[var(--text-secondary)] mb-6">
                Track the lifecycle of your complaint — from Reported → Under Review → Resolved.
                Receive notifications and estimated resolution timelines.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Status Updates
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Notifications
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Timeline Estimates
                </span>
              </div>
            </div>

            {/* Local Experience Guide */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🍲</div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Local Experience Guide
                </h2>
              </div>
              <p className="text-[var(--text-secondary)] mb-6">
                Visitors can explore an interactive map of authentic eateries, cultural spots, and lesser-known attractions recommended by locals.
                It's not about luxury — it's about real taste and true stories.
              </p>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => navigate('/explore')}
                  className="bg-[var(--accent-primary)] text-white 
                             px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                  🗺️ Interactive Map
                </button>
              </div>
            </div>

            {/* Community Dashboard */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl shadow-lg p-8 lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🗣️</div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  Community Dashboard
                </h2>
              </div>
              <p className="text-[var(--text-secondary)] mb-6">
                Residents, officials, and volunteers interact through transparent public threads — encouraging collaboration, not confrontation.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Public Forums
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Transparent Communication
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Collaborative Planning
                </span>
                <span className="px-3 py-1 bg-[var(--accent-primary)]/20 text-[var(--accent-primary)] rounded-full text-sm">
                  Volunteer Coordination
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 border-t border-[var(--border-default)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-6">
            Ready to Experience These Services?
          </h2>
          <p className="text-lg text-[var(--text-secondary)] mb-8">
            Choose your mode and start using UrbanIQ services tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/report')}
              className="bg-[var(--accent-primary)] text-white 
                             px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Report an Issue
            </button>
            <button className="bg-[var(--accent-primary)] text-white 
                             px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}