

export default function Services() {
  return (
    <div className="min-h-screen bg-[#D2B48C] dark:bg-[#3E2C1C] pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#F5E0C8] to-[#D2B48C] dark:from-[#2C1A0F] dark:to-[#3E2C1C]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            Our Services: Designed for Every Citizen and City
          </h1>
          <p className="text-xl text-[#3E2C1C] dark:text-[#D2B48C]/80 max-w-3xl mx-auto">
            Comprehensive solutions that empower citizens, assist officials, and enhance urban living for everyone.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Citizen Complaint Portal */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🧱</div>
                <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C]">
                  Citizen Complaint Portal
                </h2>
              </div>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-6">
                Upload photos or videos of civic issues like potholes, damaged streetlights, or waste dumping.
                Your report is geo-tagged and forwarded to the right municipal authority automatically.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Photo Upload
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Geo-tagging
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Auto-routing
                </span>
              </div>
            </div>

            {/* AI City Watch */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🛰️</div>
                <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C]">
                  AI City Watch
                </h2>
              </div>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-6">
                Our AI-driven system connects to local surveillance cameras to detect unusual events — from traffic jams to early warning for potential hazards — keeping both citizens and officials informed.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Real-time Monitoring
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Smart Alerts
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Traffic Analysis
                </span>
              </div>
            </div>

            {/* Live Progress Tracking */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">📈</div>
                <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C]">
                  Live Progress Tracking
                </h2>
              </div>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-6">
                Track the lifecycle of your complaint — from Reported → Under Review → Resolved.
                Receive notifications and estimated resolution timelines.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Status Updates
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Notifications
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Timeline Estimates
                </span>
              </div>
            </div>

            {/* Local Experience Guide */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🍲</div>
                <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C]">
                  Local Experience Guide
                </h2>
              </div>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-6">
                Visitors can explore a map of authentic eateries, cultural spots, and lesser-known attractions recommended by locals.
                It's not about luxury — it's about real taste and true stories.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Local Recommendations
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Interactive Maps
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Cultural Spots
                </span>
              </div>
            </div>

            {/* Community Dashboard */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8 lg:col-span-2">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🗣️</div>
                <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C]">
                  Community Dashboard
                </h2>
              </div>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-6">
                Residents, officials, and volunteers interact through transparent public threads — encouraging collaboration, not confrontation.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Public Forums
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Transparent Communication
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Collaborative Planning
                </span>
                <span className="px-3 py-1 bg-[#8B5E3C]/20 dark:bg-[#A67C52]/20 text-[#8B5E3C] dark:text-[#A67C52] rounded-full text-sm">
                  Volunteer Coordination
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#D2B48C] dark:bg-[#3E2C1C]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            Ready to Experience These Services?
          </h2>
          <p className="text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-8">
            Choose your mode and start using UrbanIQ services tailored to your needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                             px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Start Using Services
            </button>
            <button className="bg-[#1C1C1C] dark:bg-[#D2B48C] text-[#D2B48C] dark:text-[#1C1C1C] 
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