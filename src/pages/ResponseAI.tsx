import { useState } from 'react';
import { MessageSquare, Wand2, Loader2, Copy, Check } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

const TONES = ['professional', 'friendly', 'empathetic', 'apologetic', 'grateful'] as const;

export default function ResponseAI() {
  const { reviews, clients, updateReview } = useAppStore();
  const [aiKey, setAiKey] = useState(() => localStorage.getItem('rb-openai-key') || '');
  const [generating, setGenerating] = useState<string | null>(null);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [tone, setTone] = useState<typeof TONES[number]>('professional');
  const [copied, setCopied] = useState<string | null>(null);

  const unreplied = reviews.filter(r => !r.replied);

  const generateResponse = async (reviewId: string) => {
    const review = reviews.find(r => r.id === reviewId);
    if (!review || !aiKey) return;
    const client = clients.find(c => c.id === review.clientId);

    setGenerating(reviewId);
    try {
      const resp = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          provider: 'openai', apiKey: aiKey, model: 'gpt-4o-mini',
          systemPrompt: `You write review responses for businesses. Be ${tone}, concise (2-3 sentences max). Never be defensive. Always thank the reviewer.`,
          messages: [{ role: 'user', content: `Write a ${tone} response to this ${review.rating}-star ${review.platform} review for ${client?.businessName || 'our business'}:\n\n"${review.text}"\n\nBy: ${review.author}` }],
        }),
      });
      const data = await resp.json();
      if (data.content) setResponses(prev => ({ ...prev, [reviewId]: data.content }));
    } catch {}
    setGenerating(null);
  };

  const applyResponse = (reviewId: string) => {
    const text = responses[reviewId];
    if (text) updateReview(reviewId, { replied: true, replyText: text });
  };

  const saveKey = (k: string) => { setAiKey(k); localStorage.setItem('rb-openai-key', k); };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>AI Response Generator</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Generate professional replies to reviews with AI</p>
        </div>
        <div className="flex items-center gap-3">
          <select value={tone} onChange={e => setTone(e.target.value as any)} className="rounded-lg px-3 py-1.5 text-xs border" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}>
            {TONES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
          </select>
          <input value={aiKey} onChange={e => saveKey(e.target.value)} type="password" placeholder="OpenAI API Key" className="rounded-lg px-3 py-1.5 text-xs border w-48" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }} />
        </div>
      </div>

      {unreplied.length === 0 ? (
        <div className="rounded-xl border p-12 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <MessageSquare size={40} className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>All reviews have been replied to! Great work.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {unreplied.map(r => {
            const client = clients.find(c => c.id === r.clientId);
            const response = responses[r.id];
            return (
              <div key={r.id} className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{r.author}</span>
                      <span className="text-xs" style={{ color: 'var(--accent-light)' }}>→ {client?.businessName}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--surface-2)', color: 'var(--text-secondary)' }}>{r.platform}</span>
                    </div>
                    <div className="flex mt-1">{[1,2,3,4,5].map(s => <span key={s} style={{ color: s <= r.rating ? '#F59E0B' : 'var(--border)' }}>★</span>)}</div>
                  </div>
                </div>
                <p className="text-sm mb-3" style={{ color: 'var(--text)', opacity: 0.9 }}>"{r.text}"</p>
                
                {response ? (
                  <div className="rounded-lg p-4 mb-3" style={{ background: 'var(--surface-2)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium" style={{ color: 'var(--accent-light)' }}>AI Generated Response</span>
                      <button onClick={() => { navigator.clipboard.writeText(response); setCopied(r.id); setTimeout(() => setCopied(null), 1500); }} className="text-xs flex items-center gap-1" style={{ color: copied === r.id ? '#22C55E' : 'var(--text-secondary)' }}>
                        {copied === r.id ? <Check size={12} /> : <Copy size={12} />} {copied === r.id ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-sm" style={{ color: 'var(--text)' }}>{response}</p>
                  </div>
                ) : null}

                <div className="flex gap-2">
                  <button onClick={() => generateResponse(r.id)} disabled={generating === r.id || !aiKey} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-50" style={{ background: 'var(--accent)', color: '#fff' }}>
                    {generating === r.id ? <Loader2 size={12} className="animate-spin" /> : <Wand2 size={12} />} Generate
                  </button>
                  {response && (
                    <button onClick={() => applyResponse(r.id)} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: 'rgba(34,197,94,0.15)', color: '#22C55E' }}>
                      Apply & Mark Replied
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
