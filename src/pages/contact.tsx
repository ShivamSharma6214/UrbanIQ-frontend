interface ContactCard {
  icon: string;
  title: string;
  description: string;
  contacts: { type: string; value: string; link?: string }[];
}

const InputField = ({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder: string;
}) => (
  <div>
    <label className="block text-sm font-medium text-[#1C1C1C] dark:text-[#D2B48C] mb-2">
      {label}
    </label>
    {type === "textarea" ? (
      <textarea
        rows={4}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg bg-[#F5E0C8] dark:bg-[#5C432A]
                   text-[#1C1C1C] dark:text-[#D2B48C] border border-[#8B5E3C]/20
                   focus:ring-2 focus:ring-[#8B5E3C] outline-none transition-colors duration-300"
      />
    ) : type === "select" ? (
      <select
        className="w-full px-4 py-3 rounded-lg bg-[#F5E0C8] dark:bg-[#5C432A]
                   text-[#1C1C1C] dark:text-[#D2B48C] border border-[#8B5E3C]/20
                   focus:ring-2 focus:ring-[#8B5E3C] outline-none transition-colors duration-300"
      >
        <option>General Inquiry</option>
        <option>Technical Support</option>
        <option>Partnership</option>
        <option>Feedback</option>
        <option>Other</option>
      </select>
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg bg-[#F5E0C8] dark:bg-[#5C432A]
                   text-[#1C1C1C] dark:text-[#D2B48C] border border-[#8B5E3C]/20
                   focus:ring-2 focus:ring-[#8B5E3C] outline-none transition-colors duration-300"
      />
    )}
  </div>
);

export default function Contact() {
  const contactSections: ContactCard[] = [
    {
      icon: "🏠",
      title: "For Residents",
      description:
        "Report technical issues, give feedback, or suggest new features for the complaint platform.",
      contacts: [
        { type: "📧", value: "support@urbaniq.gov", link: "mailto:support@urbaniq.gov" },
        { type: "📞", value: "+91-800-CITY-HELP", link: "tel:+91800CITYHELP" },
      ],
    },
    {
      icon: "🧑‍💼",
      title: "For Government Officials",
      description:
        "Partner with UrbanIQ to integrate your city's infrastructure monitoring or citizen-feedback systems.",
      contacts: [
        { type: "📧", value: "govt.partners@urbaniq.gov", link: "mailto:govt.partners@urbaniq.gov" },
        { type: "🤝", value: "Partnership Inquiries" },
      ],
    },
    {
      icon: "🌍",
      title: "For Visitors",
      description:
        "Share your travel experience, recommend authentic places, or get assistance navigating local areas.",
      contacts: [
        { type: "📧", value: "visit@urbaniq.gov", link: "mailto:visit@urbaniq.gov" },
        { type: "🗺️", value: "Travel Assistance" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#D2B48C] dark:bg-[#3E2C1C] pt-20">

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#F5E0C8] to-[#D2B48C] dark:from-[#2C1A0F] dark:to-[#3E2C1C]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
            Let's Build Better Cities — Together
          </h1>
          <p className="text-xl text-[#3E2C1C] dark:text-[#D2B48C]/80 max-w-3xl mx-auto">
            We believe the strength of a city lies in its people.
            Whether you're a citizen, an official, or a curious traveler, we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Sections */}
      <section className="py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {contactSections.map((section, idx) => (
            <div key={idx} className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8 text-center">
              <div className="text-4xl mb-4">{section.icon}</div>
              <h2 className="text-2xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-4">
                {section.title}
              </h2>
              <p className="text-[#3E2C1C] dark:text-[#D2B48C]/80 mb-6">{section.description}</p>
              <div className="space-y-3">
                {section.contacts.map((c, i) => (
                  <div key={i} className="flex items-center justify-center">
                    <span className="mr-2">{c.type}</span>
                    {c.link ? (
                      <a href={c.link} className="text-[#8B5E3C] dark:text-[#A67C52] hover:underline">
                        {c.value}
                      </a>
                    ) : (
                      <span className="text-[#3E2C1C] dark:text-[#D2B48C]/80">{c.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Office Address Section */}
      <section className="py-16 bg-[#D2B48C] dark:bg-[#3E2C1C]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-[#F5E0C8] dark:bg-[#4A3521] rounded-xl shadow-lg p-8 text-center">
            <div className="text-4xl mb-4">📍</div>
            <h2 className="text-3xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6">
              Office Address
            </h2>
            <div className="text-lg text-[#3E2C1C] dark:text-[#D2B48C]/80 space-y-2">
              <div className="font-semibold text-[#1C1C1C] dark:text-[#D2B48C]">UrbanIQ HQ</div>
              <div>3rd Floor, Civic Innovation Center</div>
              <div>Sector-14, New Delhi, India</div>
            </div>
            <div className="mt-6 text-sm text-[#3E2C1C] dark:text-[#D2B48C]/60">
              Visit us for in-person consultations and partnership meetings
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-[#F5E0C8] dark:bg-[#2C1A0F]">
        <div className="max-w-2xl mx-auto px-6">
          <div className="bg-white dark:bg-[#4A3521] rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] mb-6 text-center">
              Send us a Message
            </h2>
            <form className="space-y-6">
              <InputField label="Name" placeholder="Your full name" />
              <InputField label="Email" type="email" placeholder="your.email@example.com" />
              <InputField label="Subject" type="select" placeholder="" />
              <InputField label="Message" type="textarea" placeholder="Tell us how we can help you..." />
              <button
                type="submit"
                className="w-full bg-[#8B5E3C] dark:bg-[#A67C52] text-[#F5E0C8] dark:text-[#1C1C1C]
                           py-3 rounded-lg font-semibold hover:opacity-90 transition
                           focus:outline-none focus:ring-0 border-0"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
