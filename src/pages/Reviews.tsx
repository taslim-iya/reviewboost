import { useState } from 'react';
import { Star, MessageSquare, Filter, ThumbsUp, ThumbsDown, Minus } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

export default function Reviews() {
  const { reviews, clients, updateReview } = useAppStore();
  const [filterPlatform, setFilterPlatform] = useState('all');
  const [filterSentiment, setFilterSentiment] = useState('all');

  const filtered = reviews.filter(r => {
    if (filterPlatform !== 'all' && r.platform !== filterPlatform) return false;
    if (filterSentiment !== 'all' && r.sentiment !== filterSentiment) return false;
    return true;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const sentimentIcon = (s: string) => s === 'positive' ? <ThumbsUp size={14} style={{ color: '#22C55E' }} /> : s === 'negative' ? <ThumbsDown size={14} style={{ color: '#EF4444' }} /> : <Minus size={14} style={{ color: '#F59E0B' }} />;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Reviews</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>All reviews across your client portfolio</p>
        </div>
        <div className="flex gap-2">
          <select value={filterPlatform} onChange={e => setFilterPlatform(e.target.value)} className="rounded-lg px-3 py-1.5 text-xs border" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}>
            <option value="all">All Platforms</option>
            <option value="google">Google</option>
            <option value="trustpilot">Trustpilot</option>
            <option value="facebook">Facebook</option>
            <option value="yelp">Yelp</option>
          </select>
          <select value={filterSentiment} onChange={e => setFilterSentiment(e.target.value)} className="rounded-lg px-3 py-1.5 text-xs border" style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}>
            <option value="all">All Sentiment</option>
            <option value="positive">Positive</option>
            <option value="neutral">Neutral</option>
            <option value="negative">Negative</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border p-12 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <Star size={40} className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>No reviews yet. Start collecting reviews from your clients' customers.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(r => {
            const client = clients.find(c => c.id === r.clientId);
            return (
              <div key={r.id} className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} size={14} fill={s <= r.rating ? '#F59E0B' : 'none'} style={{ color: s <= r.rating ? '#F59E0B' : 'var(--border)' }} />)}</div>
                    {sentimentIcon(r.sentiment)}
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--surface-2)', color: 'var(--text-secondary)' }}>{r.platform}</span>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{new Date(r.date).toLocaleDateString()}</span>
                </div>
                <p className="text-sm mt-3" style={{ color: 'var(--text)' }}>"{r.text}"</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>— {r.author}</span>
                    {client && <span className="text-xs" style={{ color: 'var(--accent-light)' }}>for {client.businessName}</span>}
                  </div>
                  {r.replied ? (
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.15)', color: '#22C55E' }}>Replied</span>
                  ) : (
                    <button onClick={() => updateReview(r.id, { replied: true, replyText: 'Thank you for your feedback!' })} className="text-xs px-3 py-1 rounded-lg" style={{ background: 'var(--accent)', color: '#fff' }}>
                      <MessageSquare size={12} className="inline mr-1" /> Reply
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
