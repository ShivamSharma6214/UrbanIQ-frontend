import { useMode } from "../contexts/ModeContext";
import { useNavigate } from "react-router-dom";

interface Complaint {
  id: number;
  title: string;
  location: string;
  status: "Resolved" | "In Review" | "Pending";
  thumbnail: string;
  time: string;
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

  const recentComplaints: Complaint[] = [
    { id: 1, title: "Pothole on Main Street", location: "Downtown District", status: "In Review", thumbnail: "🕳️", time: "2 hours ago" },
    { id: 2, title: "Broken Streetlight", location: "Central Park Area", status: "Pending", thumbnail: "💡", time: "5 hours ago" },
    { id: 3, title: "Garbage Collection Issue", location: "Residential Zone", status: "Resolved", thumbnail: "🗑️", time: "1 day ago" },
  ];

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
    <div className="min-h-screen">
      {/* Partition line below navbar */}
      <div className="fixed top-[72px] left-0 right-0 h-2 z-40
                      bg-gradient-to-r from-[#C78C5E] to-[#A67C52]
                      dark:from-[#4A3521] dark:to-[#3A2618]"></div>

      {/* Welcome Modal */}
      {showWelcomeModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-6">
          <div className="bg-white dark:bg-[#3E2C1C] rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2 sm:mb-4">
                Welcome to UrbanIQ
              </h2>
              <p className="text-lg sm:text-xl text-[#3E2C1C] dark:text-[#D2B48C]/80">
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
                  className="w-full p-4 sm:p-6 rounded-xl border-2 border-[#8B5E3C] dark:border-[#A67C52] 
                             bg-white dark:bg-[#4A3521] text-[#1C1C1C] dark:text-[#D2B48C]
                             hover:bg-[#8B5E3C] dark:hover:bg-[#A67C52] hover:text-[#F5E0C8] dark:hover:text-[#1C1C1C]
                             transition-all duration-300 text-left flex items-center space-x-4"
                >
                  <div className="text-3xl sm:text-4xl">{item.emoji}</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">{item.title}</h3>
                    <p className="text-sm sm:text-base text-[#3E2C1C] dark:text-[#D2B48C]/70">{item.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center
                        bg-gradient-to-br from-[#D2B48C] via-[#C78C5E] to-[#8B5E3C]
                        dark:from-[#3E2C1C] dark:via-[#4A3521] dark:to-[#2C1A0F] px-4 sm:px-6">
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-4">
            UrbanIQ — Your Voice, Your City
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-[#3E2C1C] dark:text-[#D2B48C]/90 mb-6 sm:mb-8">
            Report issues, discover authentic spots, and stay ahead with smart city alerts.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                               px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Report an Issue
            </button>
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                               px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Explore City
            </button>
          </div>
        </div>
      </section>

      {/* Complaints Section */}
      <section className="py-12 sm:py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2 sm:mb-4">
              Recent Civic Reports
            </h2>
            <p className="text-base sm:text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80">
              See what your neighbors are reporting and join the conversation
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {recentComplaints.map((complaint) => (
              <div key={complaint.id} className="bg-white dark:bg-[#3E2C1C] rounded-xl shadow-lg p-4 sm:p-6
                                                hover:shadow-xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="text-2xl sm:text-3xl mr-3 sm:mr-4">{complaint.thumbnail}</div>
                  <div>
                    <h3 className="font-bold text-[#1C1C1C] dark:text-[#D2B48C]">{complaint.title}</h3>
                    <p className="text-sm sm:text-base text-[#3E2C1C] dark:text-[#D2B48C]/70">{complaint.location}</p>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs sm:text-sm">
                  <span className={`px-2 py-1 rounded-full font-semibold ${
                    complaint.status === "Resolved" ? "bg-green-100 text-green-800" :
                    complaint.status === "In Review" ? "bg-yellow-100 text-yellow-800" :
                    "bg-red-100 text-red-800"
                  }`}>{complaint.status}</span>
                  <span className="text-[#3E2C1C] dark:text-[#D2B48C]/60">{complaint.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C] 
                               px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
              Report Your Issue
            </button>
          </div>
        </div>
      </section>

      {/* City Guide Section */}
      <section className="py-12 sm:py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-2 sm:mb-4">
              Discover Authentic City Spots
            </h2>
            <p className="text-base sm:text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80">
              For foreigners & locals who want authentic city experiences
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {citySpots.map((spot) => (
              <div key={spot.id} className="bg-white dark:bg-[#3E2C1C] rounded-xl shadow-lg p-4 sm:p-6
                                          hover:shadow-xl transition-all duration-300">
                <div className="mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-1">{spot.name}</h3>
                  <p className="text-sm sm:text-base text-[#8B5E3C] dark:text-[#A67C52] font-semibold">{spot.cuisine} • {spot.location}</p>
                </div>
                <p className="text-sm sm:text-base text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-4 italic">"{spot.review}"</p>
                <div className="flex justify-between items-center text-sm sm:text-base">
                  <div className="flex items-center">
                    <span className="text-yellow-500">⭐</span>
                    <span className="ml-1 font-semibold text-[#1C1C1C] dark:text-[#D2B48C]">{spot.rating}</span>
                  </div>
                  <button className="text-[#8B5E3C] dark:text-[#A67C52] font-semibold hover:opacity-80 transition text-sm sm:text-base">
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
