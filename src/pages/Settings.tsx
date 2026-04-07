import { useState } from 'react';
import { Key, Bell, Palette, Check } from 'lucide-react';

export default function SettingsPage() {
  const [openaiKey, setOpenaiKey] = useState(() => localStorage.getItem('rb-openai-key') || '');
  const [saved, setSaved] = useState(false);

  const save = () => {
    localStorage.setItem('rb-openai-key', openaiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Settings</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Configure your ReviewBoost account</p>
      </div>
      <div className="space-y-6 max-w-2xl">
        <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}><Key size={16} /> API Keys</h3>
          <div className="space-y-3">
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>OpenAI API Key (for AI responses)</label>
              <input value={openaiKey} onChange={e => setOpenaiKey(e.target.value)} type="password" placeholder="sk-..." className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
            <button onClick={save} className="px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2" style={{ background: saved ? '#22C55E' : 'var(--accent)', color: '#fff' }}>
              {saved ? <><Check size={14} /> Saved!</> : 'Save Settings'}
            </button>
          </div>
        </div>
        <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2" style={{ color: 'var(--text)' }}><Palette size={16} /> Pricing Plans</h3>
          <div className="space-y-2">
            {[
              { name: 'Starter — £99/mo', features: 'Review collection (SMS/email), QR codes, basic dashboard' },
              { name: 'Growth — £199/mo', features: 'Everything in Starter + AI responses, reputation monitoring, widget' },
              { name: 'Pro — £399/mo', features: 'Everything in Growth + NFC cards, white-label reports, GBP optimization, negative review interception' },
            ].map(p => (
              <div key={p.name} className="rounded-lg p-4 border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
                <p className="text-sm font-semibold" style={{ color: 'var(--accent-light)' }}>{p.name}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{p.features}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
