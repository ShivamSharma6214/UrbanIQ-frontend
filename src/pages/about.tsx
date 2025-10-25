
export default function About() {
  return (
    <div className="min-h-screen bg-[#D2B48C] dark:bg-[#3E2C1C] pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#F5E0C8] to-[#D2B48C] dark:from-[#2C1A0F] dark:to-[#3E2C1C]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            🏙️ Empowering Communities. Connecting Cities.
          </h1>
          <p className="text-xl text-[#3E2C1C] dark:text-[#D2B48C]/80 max-w-3xl mx-auto">
            UrbanIQ is a digital bridge between citizens, local authorities, and visitors.
            It transforms how urban problems are reported, tracked, and resolved — giving every resident a voice and every official a clear view of the city's pulse.
          </p>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Vision */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
                🌟 Vision Statement
              </h2>
              <p className="text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80 italic">
                "To make cities more transparent, responsive, and human-connected through technology and civic participation."
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
                🎯 Mission
              </h2>
              <ul className="space-y-4 text-[#3E2C1C] dark:text-[#D2B48C]/80">
                <li className="flex items-start">
                  <span className="text-[#8B5E3C] dark:text-[#A67C52] mr-3">•</span>
                  Enable citizens to raise urban issues directly with local bodies through verified photo/video evidence.
                </li>
                <li className="flex items-start">
                  <span className="text-[#8B5E3C] dark:text-[#A67C52] mr-3">•</span>
                  Simplify monitoring and response for officials through AI-driven dashboards and live insights.
                </li>
                <li className="flex items-start">
                  <span className="text-[#8B5E3C] dark:text-[#A67C52] mr-3">•</span>
                  Provide visitors a trusted guide to authentic local experiences, culture, and community.
                </li>
                <li className="flex items-start">
                  <span className="text-[#8B5E3C] dark:text-[#A67C52] mr-3">•</span>
                  Build a single digital ecosystem where government and people collaborate — not compete.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-16 bg-[#D2B48C] dark:bg-[#3E2C1C]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-4">
              Key Features
            </h2>
            <p className="text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80">
              Innovative solutions designed for modern urban living
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Video-Based Complaints */}
            <div className="bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-4">🎥</div>
              <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-3">
                Video-Based Complaints
              </h3>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80">
                Visual proofs for faster validation and accountability.
              </p>
            </div>

            {/* AI-Surveillance Integration */}
            <div className="bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-3">
                AI City Watch
              </h3>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80">
                Smart camera analytics that pre-alerts homeowners about irregular activities.
              </p>
            </div>

            {/* Authentic City Guides */}
            <div className="bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-3">
                Authentic City Guides
              </h3>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80">
                Explore local food, cultural spots, and hidden gems curated by residents.
              </p>
            </div>

            {/* Community Engagement */}
            <div className="bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-6 text-center">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-3">
                Community Engagement
              </h3>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80">
                Discuss, share, and stay updated with your neighborhood's voice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            Ready to Transform Your City?
          </h2>
          <p className="text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-8">
            Join thousands of citizens already making their cities better, one report at a time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                             px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Get Started Today
            </button>
            <button className="bg-[#1C1C1C] dark:bg-[#D2B48C] text-[#D2B48C] dark:text-[#1C1C1C] 
                             px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}