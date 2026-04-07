import { useState } from 'react';
import { Code, Copy, Check, Star, Eye } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

export default function WidgetBuilder() {
  const { clients, reviews } = useAppStore();
  const [selectedClient, setSelectedClient] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [maxReviews, setMaxReviews] = useState(5);
  const [copied, setCopied] = useState(false);

  const client = clients.find(c => c.id === selectedClient);
  const clientReviews = reviews.filter(r => r.clientId === selectedClient && r.rating >= 4).slice(0, maxReviews);

  const embedCode = `<!-- ReviewBoost Widget -->
<div id="reviewboost-widget" data-client="${client?.businessName || ''}" data-theme="${theme}" data-max="${maxReviews}"></div>
<script src="https://reviewboost.vercel.app/widget.js"></script>`;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Review Widget Builder</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Create embeddable review widgets for your clients' websites</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Widget Settings</h3>
            <div className="space-y-3">
              <select value={selectedClient} onChange={e => setSelectedClient(e.target.value)} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="">Select client...</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.businessName}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <select value={theme} onChange={e => setTheme(e.target.value as any)} className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                  <option value="light">Light Theme</option>
                  <option value="dark">Dark Theme</option>
                </select>
                <select value={maxReviews} onChange={e => setMaxReviews(+e.target.value)} className="rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                  {[3, 5, 10].map(n => <option key={n} value={n}>{n} reviews</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Embed Code</h3>
              <button onClick={() => { navigator.clipboard.writeText(embedCode); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="text-xs flex items-center gap-1" style={{ color: copied ? '#22C55E' : 'var(--accent-light)' }}>
                {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <pre className="rounded-lg p-4 text-xs overflow-x-auto" style={{ background: 'var(--bg)', color: 'var(--text-secondary)' }}>{embedCode}</pre>
          </div>

          <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>Additional Services</h3>
            <div className="space-y-2">
              {[
                { title: 'Google Business Profile Optimization', desc: 'Optimize their GBP listing for local SEO' },
                { title: 'Review Response Service', desc: 'We respond to all reviews on their behalf' },
                { title: 'Negative Review Mitigation', desc: 'Intercept unhappy customers before they post' },
                { title: 'Social Proof Integration', desc: 'Display reviews on social media automatically' },
              ].map(s => (
                <div key={s.title} className="rounded-lg p-3 border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
                  <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>{s.title}</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border overflow-hidden" style={{ background: theme === 'dark' ? '#1a1a2e' : '#ffffff', borderColor: 'var(--border)' }}>
          <div className="p-4 border-b" style={{ borderColor: theme === 'dark' ? '#333' : '#eee' }}>
            <div className="flex items-center gap-2">
              <Eye size={14} style={{ color: 'var(--accent-light)' }} />
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>Widget Preview</span>
            </div>
          </div>
          <div className="p-6">
            {client && clientReviews.length > 0 ? (
              <div>
                <div className="text-center mb-4">
                  <h4 className="font-semibold" style={{ color: theme === 'dark' ? '#f0f0f5' : '#111' }}>{client.businessName}</h4>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="#F59E0B" style={{ color: '#F59E0B' }} />)}
                    <span className="text-xs ml-1" style={{ color: theme === 'dark' ? '#888' : '#666' }}>{clientReviews.length} reviews</span>
                  </div>
                </div>
                {clientReviews.map(r => (
                  <div key={r.id} className="py-3 border-t" style={{ borderColor: theme === 'dark' ? '#333' : '#eee' }}>
                    <div className="flex mb-1">{[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= r.rating ? '#F59E0B' : 'none'} style={{ color: s <= r.rating ? '#F59E0B' : '#ddd' }} />)}</div>
                    <p className="text-sm" style={{ color: theme === 'dark' ? '#ccc' : '#333' }}>"{r.text}"</p>
                    <p className="text-xs mt-1" style={{ color: theme === 'dark' ? '#666' : '#999' }}>— {r.author}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Star size={32} className="mx-auto mb-3" style={{ color: '#ddd' }} />
                <p className="text-sm" style={{ color: '#999' }}>Select a client with reviews to preview the widget</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
