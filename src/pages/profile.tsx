import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchUser, listMyReports } from '../api';
import { Loader2, UserCircle2, FileText, Camera, Plus, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Report {
  id: number;
  title: string;
  description: string;
  status?: string;
  imageUrls?: string[];
  videoUrl?: string | null;
  created_at?: string;
}

interface MeUser {
  id?: number;
  username?: string;
  email?: string;
  date_joined?: string;
}

const ProfilePage: React.FC = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState<MeUser | null>(null);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'open' | 'resolved'>('all');
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);

  const totalReports = reports.length;
  const resolvedReports = reports.filter(r => r.status?.toLowerCase() === 'resolved').length;
  const openReports = reports.filter(r =>
    ['pending', 'in review'].includes(r.status?.toLowerCase() || '')
  ).length;

  const filteredReports = reports.filter(r => {
    if (activeTab === 'open') return ['pending', 'in review'].includes(r.status?.toLowerCase() || '');
    if (activeTab === 'resolved') return r.status?.toLowerCase() === 'resolved';
    return true;
  });

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const u = await fetchUser(token!);
        setUser(u);
        const r = await listMyReports(token!);
        setReports(r);
      } catch (e: any) {
        setError(e?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    if (token) load();
    else setLoading(false);
  }, [token]);

  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setProfileImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-primary)] pt-20">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="mb-10">
          <h1 className="text-4xl font-semibold mb-2 tracking-tight">My Profile</h1>
          <p className="text-[var(--text-secondary)]">
            Manage your account and track your civic contributions
          </p>
        </div>

        {loading && (
          <div className="flex items-center gap-3 text-[var(--text-secondary)]">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading your profile...
          </div>
        )}

        {!loading && error && (
          <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg flex gap-3">
            <AlertCircle className="h-5 w-5 mt-0.5" />
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* LEFT */}
            <div className="lg:col-span-1">
              <div className="bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-xl p-6 sticky top-24">
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto flex items-center justify-center group">
                    {profileImagePreview ? (
                      <img src={profileImagePreview} className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <UserCircle2 className="h-16 w-16 text-white/80" />
                    )}
                    <label className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/40 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition">
                      <Camera className="h-6 w-6 text-white" />
                      <input type="file" accept="image/*" onChange={handleProfileImageChange} className="hidden" />
                    </label>
                  </div>
                </div>

                <div className="text-center mb-6">
                  <h2 className="text-xl font-semibold">{user?.username}</h2>
                  <p className="text-sm text-[var(--text-secondary)]">{user?.email}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-6">
                  <div className="bg-[var(--bg-main)] border border-[var(--border-default)] rounded-lg p-3 text-center">
                    <div className="text-lg font-semibold">{totalReports}</div>
                    <div className="text-xs text-[var(--text-secondary)]">Total</div>
                  </div>
                  <div className="bg-[var(--bg-main)] border border-[var(--border-default)] rounded-lg p-3 text-center">
                    <div className="text-lg font-semibold text-blue-400">{openReports}</div>
                    <div className="text-xs text-[var(--text-secondary)]">Open</div>
                  </div>
                  <div className="bg-[var(--bg-main)] border border-[var(--border-default)] rounded-lg p-3 text-center">
                    <div className="text-lg font-semibold text-green-400">{resolvedReports}</div>
                    <div className="text-xs text-[var(--text-secondary)]">Resolved</div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/report')}
                  className="w-full bg-[var(--accent-primary)] text-white px-4 py-2 rounded-lg font-medium flex items-center justify-center gap-2"
                >
                  <Plus size={16} /> Report New Issue
                </button>
              </div>
            </div>

            {/* RIGHT */}
            <div className="lg:col-span-3">
              <div className="bg-[#020617] border border-[#1F2937] rounded-xl overflow-hidden">
                {/* ✅ FIXED TABS */}
                <div className="flex gap-1 bg-[#020617] border-b border-[#1F2937] p-1">
                  {(['all', 'open', 'resolved'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                        activeTab === tab
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-transparent text-[#9CA3AF] hover:text-white hover:bg-[#0F172A]'
                      }`}
                    >
                      {tab === 'all' && `All (${totalReports})`}
                      {tab === 'open' && `Open (${openReports})`}
                      {tab === 'resolved' && `Resolved (${resolvedReports})`}
                    </button>
                  ))}
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  {filteredReports.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="h-12 w-12 text-[var(--text-secondary)] mx-auto mb-4" />
                      No reports
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredReports.map(report => (
                        <div
                          key={report.id}
                          className="bg-[var(--bg-main)] border border-[var(--border-default)] rounded-lg p-4"
                        >
                          <h3 className="font-semibold mb-1">{report.title}</h3>
                          <p className="text-sm text-[var(--text-secondary)]">{report.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
