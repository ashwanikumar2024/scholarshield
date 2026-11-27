import Link from "next/link";
import { Shield, Search, ArrowRight, BookOpen } from "lucide-react";
import scholarships from "@/data/scholarships";
import FeaturedScholarships from "@/components/FeaturedScholarships";
import SectionHeading from "@/components/SectionHeading";
import Logo from "@/components/Logo";

export const metadata = {
  title: "ScholarShield – Find & Verify Scholarships",
  description: "Find real scholarships and verify them before you apply. Protect yourself from scholarship scams.",
};

const scamWarnings = [
  {
    icon: "💳",
    title: "UPI Registration or Processing Fee",
    description: "Legitimate 2026–27 Indian scholarships on NSP NEVER ask for registration fees, KYC fees, or security deposits.",
  },
  {
    icon: "💻",
    title: "Fake 'Free Laptop' & NSP KYC Forwards",
    description: "PIB Fact Check has debunked viral 2026 WhatsApp/Telegram schemes claiming guaranteed laptops or instant NSP selection.",
  },
  {
    icon: "⏰",
    title: "Urgency & Instant Selection Claims",
    description: 'Phrases like "Act now!", "Limited time!", or "You are selected immediately!" are classic scam red flags.',
  },
  {
    icon: "🌐",
    title: "Fake Non-.gov.in Phishing Links",
    description: "Official central government schemes only use .gov.in or .nic.in domains (like scholarships.gov.in).",
  },
];

const steps = [
  {
    step: "1",
    icon: <Search size={22} className="text-white" />,
    title: "Search Scholarships",
    description: "Browse our database of verified scholarships filtered by category, amount, and deadline.",
  },
  {
    step: "2",
    icon: <Shield size={22} className="text-white" />,
    title: "Verify Before Applying",
    description: "Use our verification tool to check for suspicious patterns and scam indicators.",
  },
  {
    step: "3",
    icon: <BookOpen size={22} className="text-white" />,
    title: "Apply Confidently",
    description: "With verified information, apply to scholarships knowing you are protected from scams.",
  },
];

export default function HomePage() {
  const featuredScholarships = scholarships.slice(0, 3);

  return (
    <div>
      <section className="bg-[#172554] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Logo size={42} />
            <span className="text-white font-bold text-xl tracking-tight">
              Scholar<span className="text-emerald-400">Shield</span>
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">
            Find Scholarships.{" "}
            <span className="text-emerald-400">Verify Before You Apply.</span>
          </h1>

          <p className="text-blue-200 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
            ScholarShield helps students discover real scholarship opportunities and avoid scams.
            Search verified scholarships and check suspicious ones before submitting personal information.
          </p>

          <div className="inline-block bg-blue-900/50 border border-blue-700 rounded-lg px-4 py-2 text-blue-300 text-sm mb-8">
            🎓 Academic Project Demo — All data is sample data for educational purposes
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/scholarships"
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-base"
            >
              <BookOpen size={20} />
              Explore Scholarships
            </Link>
            <Link
              href="/verify"
              className="border-2 border-white/40 hover:border-white text-white font-bold px-8 py-4 rounded-xl transition-colors flex items-center justify-center gap-2 text-base hover:bg-white/5"
            >
              <Shield size={20} />
              Verify a Scholarship
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-slate-100 py-6">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { value: "10+", label: "Sample Scholarships" },
              { value: "6", label: "Categories" },
              { value: "100%", label: "Free to Use" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-[#172554]">{stat.value}</div>
                <div className="text-slate-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <SectionHeading
            title="How ScholarShield Works"
            subtitle="Three simple steps to find and verify scholarships safely"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step) => (
              <div key={step.step} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
                <div className="bg-[#172554] w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <div className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full inline-block mb-3">
                  Step {step.step}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Featured Scholarships"
            subtitle="Sample scholarship opportunities — clearly labeled as demo data"
          />

          <FeaturedScholarships scholarships={featuredScholarships} />

          <div className="text-center">
            <Link
              href="/scholarships"
              className="inline-flex items-center gap-2 bg-[#172554] hover:bg-blue-900 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors"
            >
              View All Scholarships
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-red-50 border-y border-red-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-4xl mb-3">⚠️</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-3">
              Common Scholarship Scam Warning Signs
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Thousands of students lose money to fake scholarships every year. Know the red flags.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {scamWarnings.map((warning) => (
              <div key={warning.title} className="bg-white rounded-xl border border-red-200 p-5 flex gap-4">
                <div className="text-3xl flex-shrink-0">{warning.icon}</div>
                <div>
                  <h3 className="font-bold text-slate-800 mb-1">🚩 {warning.title}</h3>
                  <p className="text-slate-600 text-sm">{warning.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/verify"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 rounded-xl font-semibold transition-colors"
            >
              <Shield size={18} />
              Check a Suspicious Scholarship
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
