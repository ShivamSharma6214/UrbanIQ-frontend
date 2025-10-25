import { useState } from "react";

export default function Visitor() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  
  const categories = [
    { id: "all", name: "All Spots", icon: "🌟" },
    { id: "food", name: "Food & Dining", icon: "🍽️" },
    { id: "culture", name: "Culture & Arts", icon: "🎭" },
    { id: "nature", name: "Nature & Parks", icon: "🌳" },
    { id: "nightlife", name: "Nightlife", icon: "🌙" }
  ];

  const citySpots = [
    {
      id: 1,
      name: "The Hidden Café",
      category: "food",
      cuisine: "Local Fusion",
      location: "Old Town",
      rating: "4.8",
      review: "Authentic local flavors with a modern twist",
      image: "☕",
      price: "$$",
      hours: "7AM - 9PM"
    },
    {
      id: 2,
      name: "Street Art Gallery",
      category: "culture",
      cuisine: "Cultural Spot",
      location: "Arts District",
      rating: "4.9",
      review: "Amazing murals and local artist showcases",
      image: "🎨",
      price: "Free",
      hours: "10AM - 6PM"
    },
    {
      id: 3,
      name: "Night Market",
      category: "nightlife",
      cuisine: "Street Food",
      location: "Downtown",
      rating: "4.7",
      review: "Best place to experience local nightlife",
      image: "🌙",
      price: "$",
      hours: "6PM - 2AM"
    },
    {
      id: 4,
      name: "Central Park",
      category: "nature",
      cuisine: "Nature Spot",
      location: "City Center",
      rating: "4.6",
      review: "Beautiful green space perfect for relaxation",
      image: "🌳",
      price: "Free",
      hours: "24/7"
    },
    {
      id: 5,
      name: "Local Brewery",
      category: "food",
      cuisine: "Craft Beer",
      location: "Industrial District",
      rating: "4.5",
      review: "Best local craft beer in the city",
      image: "🍺",
      price: "$$",
      hours: "4PM - 11PM"
    },
    {
      id: 6,
      name: "Historic Museum",
      category: "culture",
      cuisine: "Museum",
      location: "Heritage Quarter",
      rating: "4.8",
      review: "Fascinating local history and artifacts",
      image: "🏛️",
      price: "$",
      hours: "9AM - 5PM"
    }
  ];

  const filteredSpots = selectedCategory === "all" 
    ? citySpots 
    : citySpots.filter(spot => spot.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#D2B48C] dark:bg-[#3E2C1C] py-8">
      {/* Partitioning line after navbar */}
      <div className="fixed top-[72px] left-0 right-0 h-2 z-40
                      bg-gradient-to-r from-[#C78C5E] to-[#A67C52]
                      dark:from-[#4A3521] dark:to-[#3A2618]"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-4">
            🗺️ Visitor Guide
          </h1>
          <p className="text-xl text-[#3E2C1C] dark:text-[#D2B48C]/80">
            Discover authentic spots and hidden gems in our beautiful city
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-[#4A3521] rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
              Interactive Map
            </h3>
            <p className="text-[#3E2C1C] dark:text-[#D2B48C]/70 mb-4">
              Explore all recommended spots on an interactive city map
            </p>
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                             px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Open Map
            </button>
          </div>

          <div className="bg-white dark:bg-[#4A3521] rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-4">🍽️</div>
            <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
              Food Tours
            </h3>
            <p className="text-[#3E2C1C] dark:text-[#D2B48C]/70 mb-4">
              Join guided food tours to taste authentic local cuisine
            </p>
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                             px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Book Tour
            </button>
          </div>

          <div className="bg-white dark:bg-[#4A3521] rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
              Mobile Guide
            </h3>
            <p className="text-[#3E2C1C] dark:text-[#D2B48C]/70 mb-4">
              Download our mobile app for offline city exploration
            </p>
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                             px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition
                             focus:outline-none focus:ring-0 border-0"
                    style={{ outline: 'none', border: 'none' }}>
              Download
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-4">
            Explore by Category
          </h2>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300
                  ${selectedCategory === category.id
                    ? 'bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C]'
                    : 'bg-white dark:bg-[#4A3521] text-[#1C1C1C] dark:text-[#D2B48C] hover:bg-[#8B5E3C]/20 dark:hover:bg-[#A67C52]/20'
                  }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* City Spots Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            Recommended Spots
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpots.map((spot) => (
              <div key={spot.id} className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-6
                                          hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{spot.image}</div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-1">
                      {spot.name}
                    </h3>
                    <p className="text-sm text-[#8B5E3C] dark:text-[#A67C52] font-semibold">
                      {spot.cuisine} • {spot.location}
                    </p>
                  </div>
                </div>
                
                <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-4 italic">
                  "{spot.review}"
                </p>
                
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center">
                    <span className="text-yellow-500">⭐</span>
                    <span className="ml-1 text-sm font-semibold text-[#1C1C1C] dark:text-[#D2B48C]">
                      {spot.rating}
                    </span>
                  </div>
                  <div className="text-sm text-[#3E2C1C] dark:text-[#D2B48C]/70">
                    {spot.price} • {spot.hours}
                  </div>
                </div>
                
                <button className="w-full bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                                 py-2 rounded-lg font-semibold hover:opacity-90 transition
                                 focus:outline-none focus:ring-0 border-0"
                        style={{ outline: 'none', border: 'none' }}>
                  Explore on Map →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Local Tips */}
        <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            💡 Local Tips for Visitors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
                Best Times to Visit
              </h3>
              <ul className="text-[#3E2C1C] dark:text-[#D2B48C]/80 space-y-1">
                <li>• Early morning (7-9 AM) for peaceful walks</li>
                <li>• Late afternoon (4-6 PM) for golden hour photos</li>
                <li>• Evening (7-9 PM) for local dining experience</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
                Transportation Tips
              </h3>
              <ul className="text-[#3E2C1C] dark:text-[#D2B48C]/80 space-y-1">
                <li>• Use public transport for authentic experience</li>
                <li>• Walk between nearby attractions</li>
                <li>• Download local transport app</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
