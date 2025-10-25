import { useState } from "react";

export default function Casual() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  const filters = [
    { id: "all", name: "All Content", icon: "🌟" },
    { id: "funny", name: "Funny", icon: "😂" },
    { id: "interesting", name: "Interesting", icon: "🤔" },
    { id: "viral", name: "Viral", icon: "🔥" },
    { id: "recent", name: "Recent", icon: "⏰" }
  ];

  const casualContent = [
    {
      id: 1,
      title: "Pothole So Deep It Has Its Own Ecosystem",
      location: "Downtown District",
      category: "funny",
      thumbnail: "🕳️",
      time: "2 hours ago",
      description: "This pothole has been here so long, I think it's starting to develop its own weather system. Maybe we should charge admission?",
      likes: 1247,
      comments: 89,
      shares: 156,
      author: "LocalResident23"
    },
    {
      id: 2,
      title: "Streetlight That Only Works During Solar Eclipses",
      location: "Central Park Area",
      category: "interesting",
      thumbnail: "💡",
      time: "5 hours ago",
      description: "This streetlight has a very specific schedule. It only turns on during solar eclipses and when Mercury is in retrograde. Very efficient!",
      likes: 892,
      comments: 67,
      shares: 98,
      author: "AstronomyFan"
    },
    {
      id: 3,
      title: "Garbage Truck That's Actually a Time Machine",
      location: "Residential Zone",
      category: "viral",
      thumbnail: "🗑️",
      time: "1 day ago",
      description: "This garbage truck hasn't been seen in weeks, but I swear I saw it in a 1990s movie. Is it collecting garbage or memories?",
      likes: 2156,
      comments: 234,
      shares: 445,
      author: "TimeTraveler99"
    },
    {
      id: 4,
      title: "Traffic Light That's Just Vibing",
      location: "Highway Intersection",
      category: "funny",
      thumbnail: "🚦",
      time: "3 hours ago",
      description: "This traffic light has been stuck on red for 3 hours. It's not broken, it's just really committed to the aesthetic. Respect.",
      likes: 1876,
      comments: 145,
      shares: 267,
      author: "VibeChecker"
    },
    {
      id: 5,
      title: "Sidewalk That's Actually a Secret Message",
      location: "Arts District",
      category: "interesting",
      thumbnail: "🛤️",
      time: "6 hours ago",
      description: "If you walk on this sidewalk in a specific pattern, it spells out 'HELP' in Morse code. Very creative way to report issues!",
      likes: 743,
      comments: 56,
      shares: 89,
      author: "CodeBreaker"
    },
    {
      id: 6,
      title: "Park Bench That's Seen Too Much",
      location: "City Park",
      category: "viral",
      thumbnail: "🪑",
      time: "4 hours ago",
      description: "This park bench has the thousand-yard stare of a bench that's witnessed every breakup, proposal, and existential crisis in the city.",
      likes: 3245,
      comments: 456,
      shares: 678,
      author: "BenchTherapist"
    }
  ];

  const filteredContent = selectedFilter === "all" 
    ? casualContent 
    : casualContent.filter(content => content.category === selectedFilter);

  return (
    <div className="min-h-screen bg-[#D2B48C] dark:bg-[#3E2C1C] py-8">
      {/* Partitioning line after navbar */}
      <div className="fixed top-[72px] left-0 right-0 h-2 z-40
                      bg-gradient-to-r from-[#C78C5E] to-[#A67C52]
                      dark:from-[#4A3521] dark:to-[#3A2618]"></div>

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-4">
            🎭 Casual Mode
          </h1>
          <p className="text-xl text-[#3E2C1C] dark:text-[#D2B48C]/80">
            Browse city content for fun and entertainment
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300
                  ${selectedFilter === filter.id
                    ? 'bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C]'
                    : 'bg-[#F5E0C8] dark:bg-[#4A3521] text-[#1C1C1C] dark:text-[#D2B48C] hover:bg-[#8B5E3C]/20 dark:hover:bg-[#A67C52]/20'
                  }`}
              >
                <span className="mr-2">{filter.icon}</span>
                {filter.name}
              </button>
            ))}
          </div>
        </div>

        {/* Content Feed */}
        <div className="space-y-6">
          {filteredContent.map((content) => (
            <div key={content.id} className="bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-6
                                            hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="flex items-center mb-4">
                <div className="text-3xl mr-4">{content.thumbnail}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-1">
                    {content.title}
                  </h3>
                  <div className="flex items-center text-sm text-[#3E2C1C] dark:text-[#D2B48C]/70">
                    <span className="mr-4">📍 {content.location}</span>
                    <span className="mr-4">👤 {content.author}</span>
                    <span>⏰ {content.time}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-4 leading-relaxed">
                {content.description}
              </p>

              {/* Engagement Stats */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-[#3E2C1C] dark:text-[#D2B48C]/70 
                                   hover:text-[#8B5E3C] dark:hover:text-[#A67C52] transition">
                    <span>👍</span>
                    <span className="text-sm font-semibold">{content.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-[#3E2C1C] dark:text-[#D2B48C]/70 
                                   hover:text-[#8B5E3C] dark:hover:text-[#A67C52] transition">
                    <span>💬</span>
                    <span className="text-sm font-semibold">{content.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-[#3E2C1C] dark:text-[#D2B48C]/70 
                                   hover:text-[#8B5E3C] dark:hover:text-[#A67C52] transition">
                    <span>🔄</span>
                    <span className="text-sm font-semibold">{content.shares}</span>
                  </button>
                </div>
                
                <button className="text-[#8B5E3C] dark:text-[#A67C52] font-semibold text-sm
                                 hover:opacity-80 transition">
                  Share →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trending Section */}
        <div className="mt-12 bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            🔥 Trending This Week
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
                Most Liked
              </h3>
              <p className="text-sm text-[#3E2C1C] dark:text-[#D2B48C]/70">
                "Pothole So Deep It Has Its Own Ecosystem"
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">💬</div>
              <h3 className="font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
                Most Discussed
              </h3>
              <p className="text-sm text-[#3E2C1C] dark:text-[#D2B48C]/70">
                "Park Bench That's Seen Too Much"
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🚀</div>
              <h3 className="font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
                Most Shared
              </h3>
              <p className="text-sm text-[#3E2C1C] dark:text-[#D2B48C]/70">
                "Garbage Truck That's Actually a Time Machine"
              </p>
            </div>
          </div>
        </div>

        {/* Fun Stats */}
        <div className="mt-8 bg-gradient-to-r from-[#8B5E3C] to-[#A67C52] dark:from-[#A67C52] dark:to-[#C78C5E] 
                        rounded-xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-[#F5E0C8] dark:text-[#1C1C1C] mb-6">
            📊 Fun Community Stats
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <div className="text-3xl font-bold text-[#F5E0C8] dark:text-[#1C1C1C] mb-2">12.5K</div>
              <div className="text-[#F5E0C8]/80 dark:text-[#1C1C1C]/80">Total Laughs</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F5E0C8] dark:text-[#1C1C1C] mb-2">3.2K</div>
              <div className="text-[#F5E0C8]/80 dark:text-[#1C1C1C]/80">Creative Posts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F5E0C8] dark:text-[#1C1C1C] mb-2">8.7K</div>
              <div className="text-[#F5E0C8]/80 dark:text-[#1C1C1C]/80">Community Members</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#F5E0C8] dark:text-[#1C1C1C] mb-2">156</div>
              <div className="text-[#F5E0C8]/80 dark:text-[#1C1C1C]/80">Viral Moments</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
