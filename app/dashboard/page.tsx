import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { Sprout, MapPin, UserCircle } from 'lucide-react';
import WeatherWidget from '@/components/dashboard/WeatherWidget';
import VoiceAssistant from '@/components/dashboard/VoiceAssistant';
import MarketRatesChart from '@/components/dashboard/MarketRatesChart';

export const metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect('/login');

  const user = session.user as any;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">

      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {session.user?.name} 👋</h1>
          <p className="text-green-200 text-sm mt-1">خوش آمدید</p>
          {(user?.province || user?.city) && (
            <p className="text-green-300 text-xs mt-1 flex items-center gap-1">
              <MapPin size={13} />
              {[user.province, user.city].filter(Boolean).join(', ')}
            </p>
          )}
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link
            href="/crops"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors flex items-center gap-2"
          >
            <Sprout size={16} /> Crop Database
          </Link>
          <Link
            href="/profile"
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors flex items-center gap-2"
          >
            <UserCircle size={16} /> My Profile
          </Link>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total Crops', value: '12', emoji: '🌾', sub: 'in database' },
          { label: 'Provinces', value: '4', emoji: '🗺️', sub: 'Punjab, Sindh, KPK, Balochistan' },
          { label: 'Market Cities', value: '6+', emoji: '🏪', sub: 'live pricing' },
          { label: 'Languages', value: '2', emoji: '🗣️', sub: 'English & Urdu' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
            <div className="text-3xl mb-2">{s.emoji}</div>
            <div className="text-2xl font-bold text-green-800">{s.value}</div>
            <div className="text-xs font-medium text-gray-600 mt-0.5">{s.label}</div>
            <div className="text-xs text-gray-400 mt-0.5 hidden sm:block">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Weather */}
      <WeatherWidget />

      {/* Market rates chart */}
      <MarketRatesChart />

      {/* Voice assistant */}
      <VoiceAssistant />

      {/* Quick links */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="font-semibold text-gray-800 mb-4 text-lg">Quick Access / فوری رسائی</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { href: '/crops', emoji: '🌾', title: 'Browse All Crops', desc: 'Fertilizers, diseases, yield data' },
            { href: '/profile', emoji: '👤', title: 'Edit Your Profile', desc: 'Phone, city, voice settings' },
            { href: '/crops', emoji: '💹', title: 'Market Rates', desc: 'Latest prices per maund' },
          ].map(q => (
            <Link
              key={q.title}
              href={q.href}
              className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-colors group"
            >
              <span className="text-2xl">{q.emoji}</span>
              <div>
                <div className="text-sm font-medium text-gray-800 group-hover:text-green-800">{q.title}</div>
                <div className="text-xs text-gray-400">{q.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}
