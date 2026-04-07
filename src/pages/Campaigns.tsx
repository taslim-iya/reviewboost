import { useState } from 'react';
import { Plus, Play, Pause, Megaphone, X } from 'lucide-react';
import { useAppStore, type ReviewPlatform } from '@/store/appStore';

export default function Campaigns() {
  const { campaigns, clients, addCampaign, updateCampaign } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ clientId: '', name: '', type: 'email' as 'sms' | 'email' | 'qr' | 'nfc', platform: 'google' as ReviewPlatform, message: '' });

  const handleAdd = () => {
    if (!form.clientId || !form.name) return;
    addCampaign({
      id: crypto.randomUUID(),
      ...form,
      active: true,
      sentCount: 0,
      completedCount: 0,
      createdAt: new Date().toISOString(),
    });
    setShowForm(false);
    setForm({ clientId: '', name: '', type: 'email', platform: 'google', message: '' });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Campaigns</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Automated review collection campaigns</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium" style={{ background: 'var(--accent)', color: '#fff' }}>
          <Plus size={16} /> New Campaign
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.6)' }}>
          <div className="w-full max-w-lg rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold" style={{ color: 'var(--text)' }}>New Campaign</h2>
              <button onClick={() => setShowForm(false)}><X size={18} style={{ color: 'var(--text-secondary)' }} /></button>
            </div>
            <div className="space-y-3">
              <select value={form.clientId} onChange={e => setForm(f => ({ ...f, clientId: e.target.value }))} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="">Select client...</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.businessName}</option>)}
              </select>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Campaign name" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as any }))} className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                  <option value="email">Email</option>
                  <option value="sms">SMS</option>
                  <option value="qr">QR Code</option>
                  <option value="nfc">NFC Tap</option>
                </select>
                <select value={form.platform} onChange={e => setForm(f => ({ ...f, platform: e.target.value as ReviewPlatform }))} className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                  <option value="google">Google</option>
                  <option value="trustpilot">Trustpilot</option>
                  <option value="facebook">Facebook</option>
                </select>
              </div>
              <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Custom message (optional)" rows={3} className="w-full rounded-lg px-3 py-2 text-sm border resize-none" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
              <button onClick={handleAdd} className="w-full py-2.5 rounded-lg text-sm font-medium" style={{ background: 'var(--accent)', color: '#fff' }}>Create Campaign</button>
            </div>
          </div>
        </div>
      )}

      {campaigns.length === 0 ? (
        <div className="rounded-xl border p-12 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <Megaphone size={40} className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No campaigns yet. Create your first automated review collection campaign.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {campaigns.map(c => {
            const client = clients.find(cl => cl.id === c.clientId);
            const rate = c.sentCount > 0 ? ((c.completedCount / c.sentCount) * 100).toFixed(0) : '0';
            return (
              <div key={c.id} className="rounded-xl p-5 border flex items-center justify-between" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div>
                  <h3 className="font-semibold text-sm" style={{ color: 'var(--text)' }}>{c.name}</h3>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{client?.businessName} • {c.type.toUpperCase()} • {c.platform}</p>
                  <div className="flex gap-4 mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <span>Sent: {c.sentCount}</span>
                    <span>Completed: {c.completedCount}</span>
                    <span>Rate: {rate}%</span>
                  </div>
                </div>
                <button onClick={() => updateCampaign(c.id, { active: !c.active })} className="p-2 rounded-lg" style={{ background: c.active ? 'rgba(34,197,94,0.15)' : 'var(--surface-2)' }}>
                  {c.active ? <Pause size={16} style={{ color: '#22C55E' }} /> : <Play size={16} style={{ color: 'var(--text-secondary)' }} />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
