'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  User, Mail, Phone, MapPin, Mic, MicOff,
  Save, CheckCircle2, AlertCircle, Loader2, Calendar, MessageSquare
} from 'lucide-react';

interface FarmerProfile {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  province: string;
  city: string | null;
  createdAt: string;
  settings: { languageId: number; voiceEnabled: boolean; theme: string } | null;
  _count: { voiceQueries: number };
}

const provinces = ['Punjab', 'Sindh', 'KPK', 'Balochistan'];

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [form, setForm] = useState({ phone: '', city: '', province: 'Punjab', voiceEnabled: true, theme: 'light' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') { router.push('/login'); return; }
    if (status !== 'authenticated') return;

    fetch('/api/farmers')
      .then(r => r.json())
      .then((data: FarmerProfile) => {
        setProfile(data);
        setForm({
          phone: data.phone ?? '',
          city: data.city ?? '',
          province: data.province,
          voiceEnabled: data.settings?.voiceEnabled ?? true,
          theme: data.settings?.theme ?? 'light',
        });
      })
      .catch(() => setMessage({ type: 'error', text: 'Failed to load profile.' }))
      .finally(() => setLoading(false));
  }, [status, router]);

  async function handleSave() {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/farmers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage({ type: 'success', text: 'Profile updated successfully! / پروفائل اپ ڈیٹ ہو گیا' });
        setProfile(prev => prev ? { ...prev, ...form } : prev);
      } else {
        setMessage({ type: 'error', text: 'Failed to update profile.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Network error. Please try again.' });
    } finally {
      setSaving(false);
    }
  }

  if (loading || status === 'loading') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 flex items-center justify-center gap-3 text-gray-400">
        <Loader2 size={22} className="animate-spin" />
        <span>Loading profile...</span>
      </div>
    );
  }

  if (!profile) return null;

  const inputClass = 'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white';

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 text-white rounded-2xl p-6 flex items-center gap-5">
        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl font-bold">
          {profile.fullName.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{profile.fullName}</h1>
          <p className="text-green-200 text-sm flex items-center gap-1 mt-1">
            <Mail size={13} /> {profile.email}
          </p>
          <p className="text-green-300 text-xs mt-1 flex items-center gap-1">
            <Calendar size={12} />
            Member since {new Date(profile.createdAt).toLocaleDateString('en-PK', { year: 'numeric', month: 'long' })}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Province', value: profile.province, emoji: '🗺️' },
          { label: 'City', value: profile.city || '—', emoji: '🏙️' },
          { label: 'Voice Queries', value: profile._count.voiceQueries.toString(), emoji: '🎤' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="font-semibold text-gray-900 text-sm truncate">{s.value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Feedback message */}
      {message && (
        <div className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm border ${
          message.type === 'success'
            ? 'bg-green-50 border-green-100 text-green-700'
            : 'bg-red-50 border-red-100 text-red-700'
        }`}>
          {message.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {message.text}
        </div>
      )}

      {/* Edit form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
        <h2 className="font-semibold text-gray-800 text-lg">Edit Profile / پروفائل ترمیم</h2>

        {/* Read-only fields */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Full Name</label>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm text-gray-500">
            <User size={14} className="text-gray-400" />
            {profile.fullName}
            <span className="ml-auto text-xs text-gray-400">Cannot change</span>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Email</label>
          <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm text-gray-500">
            <Mail size={14} className="text-gray-400" />
            {profile.email}
            <span className="ml-auto text-xs text-gray-400">Cannot change</span>
          </div>
        </div>

        {/* Editable fields */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700 uppercase tracking-wide">Phone / فون نمبر</label>
          <div className="relative">
            <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={form.phone}
              onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
              placeholder="03001234567"
              className={`${inputClass} pl-9`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700 uppercase tracking-wide">Province / صوبہ</label>
            <select
              value={form.province}
              onChange={e => setForm(p => ({ ...p, province: e.target.value }))}
              className={inputClass}
            >
              {provinces.map(pr => <option key={pr}>{pr}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-700 uppercase tracking-wide">City / شہر</label>
            <div className="relative">
              <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={form.city}
                onChange={e => setForm(p => ({ ...p, city: e.target.value }))}
                placeholder="Lahore"
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>
        </div>

        {/* Voice toggle */}
        <div className="space-y-1">
          <label className="text-xs font-medium text-gray-700 uppercase tracking-wide">Preferences / ترجیحات</label>
          <button
            type="button"
            onClick={() => setForm(p => ({ ...p, voiceEnabled: !p.voiceEnabled }))}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
              form.voiceEnabled
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-gray-50 border-gray-200 text-gray-500'
            }`}
          >
            {form.voiceEnabled ? <Mic size={16} className="text-green-600" /> : <MicOff size={16} />}
            Voice Assistant — {form.voiceEnabled ? 'Enabled / فعال' : 'Disabled / غیر فعال'}
            <span className={`ml-auto w-9 h-5 rounded-full transition-colors ${form.voiceEnabled ? 'bg-green-500' : 'bg-gray-300'} relative`}>
              <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${form.voiceEnabled ? 'left-4' : 'left-0.5'}`} />
            </span>
          </button>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-green-700 hover:bg-green-600 disabled:bg-gray-300 text-white font-semibold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Saving...' : 'Save Changes / محفوظ کریں'}
        </button>
      </div>

      {/* Voice history note */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-start gap-3">
        <MessageSquare size={18} className="text-amber-600 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium text-amber-800">Voice Query History</p>
          <p className="text-xs text-amber-600 mt-0.5">
            You have made <strong>{profile._count.voiceQueries}</strong> voice queries total.
            All queries are logged per session for analytics and improvement.
          </p>
        </div>
      </div>
    </div>
  );
}
