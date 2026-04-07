import { useState } from 'react';
import { Plus, Trash2, Building2, Star, X } from 'lucide-react';
import { useAppStore, type Client, type ReviewPlatform } from '@/store/appStore';

const PLATFORMS: { id: ReviewPlatform; label: string }[] = [
  { id: 'google', label: 'Google' },
  { id: 'trustpilot', label: 'Trustpilot' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'yelp', label: 'Yelp' },
  { id: 'tripadvisor', label: 'TripAdvisor' },
  { id: 'yell', label: 'Yell' },
];

const PLANS = ['starter', 'growth', 'pro'] as const;
const PLAN_COLORS = { starter: '#06B6D4', growth: '#6366F1', pro: '#F59E0B' };

export default function Clients() {
  const { clients, reviews, addClient, deleteClient } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ businessName: '', category: '', email: '', phone: '', address: '', googlePlaceId: '', platforms: ['google'] as ReviewPlatform[], plan: 'growth' as const });

  const handleAdd = () => {
    if (!form.businessName) return;
    addClient({
      id: crypto.randomUUID(),
      ...form,
      createdAt: new Date().toISOString(),
    });
    setForm({ businessName: '', category: '', email: '', phone: '', address: '', googlePlaceId: '', platforms: ['google'], plan: 'growth' });
    setShowForm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Clients</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Manage businesses you're helping with reviews</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium" style={{ background: 'var(--accent)', color: '#fff' }}>
          <Plus size={16} /> Add Client
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)' }}>
          <div className="w-full max-w-lg rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>New Client</h2>
              <button onClick={() => setShowForm(false)}><X size={18} style={{ color: 'var(--text-secondary)' }} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.businessName} onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))} placeholder="Business name *" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
              <div className="grid grid-cols-2 gap-3">
                <input value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} placeholder="Category" className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                <select value={form.plan} onChange={e => setForm(f => ({ ...f, plan: e.target.value as any }))} className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                  {PLANS.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="Email" className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Phone" className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
              </div>
              <input value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Address" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
              <input value={form.googlePlaceId} onChange={e => setForm(f => ({ ...f, googlePlaceId: e.target.value }))} placeholder="Google Place ID (optional)" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
              <div>
                <label className="text-xs mb-2 block" style={{ color: 'var(--text-secondary)' }}>Review Platforms</label>
                <div className="flex flex-wrap gap-2">
                  {PLATFORMS.map(p => (
                    <button key={p.id} onClick={() => setForm(f => ({ ...f, platforms: f.platforms.includes(p.id) ? f.platforms.filter(x => x !== p.id) : [...f.platforms, p.id] }))} className="px-3 py-1 rounded-full text-xs font-medium border transition" style={{ background: form.platforms.includes(p.id) ? 'var(--accent)' : 'transparent', color: form.platforms.includes(p.id) ? '#fff' : 'var(--text-secondary)', borderColor: form.platforms.includes(p.id) ? 'var(--accent)' : 'var(--border)' }}>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleAdd} className="w-full py-2.5 rounded-lg text-sm font-medium mt-2" style={{ background: 'var(--accent)', color: '#fff' }}>Add Client</button>
            </div>
          </div>
        </div>
      )}

      {clients.length === 0 ? (
        <div className="rounded-xl border p-12 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <Building2 size={40} className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No clients yet. Add your first business to start managing their reviews.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {clients.map(c => {
            const clientReviews = reviews.filter(r => r.clientId === c.id);
            const avg = clientReviews.length ? (clientReviews.reduce((a, r) => a + r.rating, 0) / clientReviews.length).toFixed(1) : '-';
            return (
              <div key={c.id} className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold" style={{ color: 'var(--text)' }}>{c.businessName}</h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{c.category} • {c.address}</p>
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background: `${PLAN_COLORS[c.plan]}20`, color: PLAN_COLORS[c.plan] }}>{c.plan}</span>
                </div>
                <div className="flex items-center gap-4 mt-4 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <span className="flex items-center gap-1"><Star size={12} style={{ color: '#F59E0B' }} /> {avg} ({clientReviews.length})</span>
                  <span>{c.platforms.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(', ')}</span>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{c.email}</span>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>•</span>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{c.phone}</span>
                  <button onClick={() => deleteClient(c.id)} className="ml-auto p-1 rounded hover:bg-red-500/10"><Trash2 size={14} style={{ color: 'var(--danger)' }} /></button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
