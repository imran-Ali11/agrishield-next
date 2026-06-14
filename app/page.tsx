import Link from 'next/link';
import Image from 'next/image';
import { Sprout, CloudSun, Mic, Shield, TrendingUp, Users } from 'lucide-react';

const features = [
  {
    icon: <Sprout className="text-green-600" size={28} />,
    title: '12 Major Crops',
    desc: 'Complete database of Punjab & Sindh crops with fertilizer schedules, disease guides, and market rates.',
  },
  {
    icon: <CloudSun className="text-amber-500" size={28} />,
    title: 'Smart Weather',
    desc: 'Live GPS-based weather via Open-Meteo API. Automatically falls back to demo data when offline.',
  },
  {
    icon: <Mic className="text-purple-600" size={28} />,
    title: 'Bilingual Voice AI',
    desc: 'Ask questions in English or Urdu. The assistant detects the language and responds accordingly.',
  },
  {
    icon: <Shield className="text-blue-600" size={28} />,
    title: 'Secure Auth',
    desc: 'JWT-based sessions with bcrypt password hashing. Your data stays private and protected.',
  },
  {
    icon: <TrendingUp className="text-orange-500" size={28} />,
    title: 'Market Rates',
    desc: 'Real-time market price tracking per maund across major cities like Lahore, Karachi, and Multan.',
  },
  {
    icon: <Users className="text-teal-600" size={28} />,
    title: 'Farmer Profiles',
    desc: 'Province & city-aware profiles with language and voice preferences stored per farmer.',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-green-200 text-sm mb-6">
              🇵🇰 Built for Pakistani Farmers
            </div>
            <h1 className="text-5xl font-bold leading-tight mb-4">
              Smart Today,<br />
              <span className="text-green-300">Secure Tomorrow</span>
            </h1>
            <p className="text-green-100 text-lg mb-4">آج ہوشیار، کل محفوظ</p>
            <p className="text-green-200 text-base mb-8 max-w-xl">
              AgriShield helps farmers of Punjab and Sindh make data-driven decisions with live weather, 
              crop guidance, bilingual voice assistance, and market rates — all in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/register"
                className="bg-white text-green-900 font-semibold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors shadow-lg"
              >
                Get Started Free
              </Link>
              <Link
                href="/crops"
                className="bg-white/10 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors"
              >
                Browse Crops
              </Link>
            </div>
          </div>
          <div className="relative w-52 h-52 lg:w-64 lg:h-64 shrink-0">
            <div className="absolute inset-0 bg-white/10 rounded-3xl blur-xl" />
            <Image
              src="/images/logo.png"
              alt="AgriShield"
              fill
              className="object-contain drop-shadow-2xl relative"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Everything a Farmer Needs</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            From sowing schedules to disease treatment, market prices to real-time weather — AgriShield covers it all.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Growing Smarter Today</h2>
          <p className="text-green-200 mb-8">Join thousands of farmers already using AgriShield across Punjab and Sindh.</p>
          <Link
            href="/register"
            className="inline-block bg-white text-green-900 font-bold px-8 py-3 rounded-xl hover:bg-green-50 transition-colors shadow-lg text-lg"
          >
            Register Now — یہاں رجسٹر کریں
          </Link>
        </div>
      </section>
    </div>
  );
}
