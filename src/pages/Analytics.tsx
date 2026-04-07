import { useAppStore } from '@/store/appStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Star, Send, Users } from 'lucide-react';

export default function Analytics() {
  const { reviews, reviewRequests, clients } = useAppStore();

  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(); d.setMonth(d.getMonth() - (5 - i));
    const month = d.toLocaleString('default', { month: 'short' });
    const monthReviews = reviews.filter(r => new Date(r.date).getMonth() === d.getMonth() && new Date(r.date).getFullYear() === d.getFullYear());
    return { month, reviews: monthReviews.length, avgRating: monthReviews.length ? +(monthReviews.reduce((a, r) => a + r.rating, 0) / monthReviews.length).toFixed(1) : 0 };
  });

  const sentimentData = [
    { name: 'Positive', value: reviews.filter(r => r.sentiment === 'positive').length, color: '#22C55E' },
    { name: 'Neutral', value: reviews.filter(r => r.sentiment === 'neutral').length, color: '#F59E0B' },
    { name: 'Negative', value: reviews.filter(r => r.sentiment === 'negative').length, color: '#EF4444' },
  ];

  const conversionRate = reviewRequests.length ? ((reviewRequests.filter(r => r.status === 'completed').length / reviewRequests.length) * 100).toFixed(0) : '0';
  const responseRate = reviews.length ? ((reviews.filter(r => r.replied).length / reviews.length) * 100).toFixed(0) : '0';

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Analytics</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Performance insights across all clients</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Reviews', value: reviews.length, icon: Star },
          { label: 'Active Clients', value: clients.length, icon: Users },
          { label: 'Conversion Rate', value: `${conversionRate}%`, icon: Send },
          { label: 'Response Rate', value: `${responseRate}%`, icon: TrendingUp },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <s.icon size={14} style={{ color: 'var(--accent-light)' }} />
            </div>
            <div className="text-xl font-bold" style={{ color: 'var(--text)' }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Reviews Over Time</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fill: '#8888A0', fontSize: 11 }} />
              <YAxis tick={{ fill: '#8888A0', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1A1A25', border: '1px solid #2A2A3A', borderRadius: 8, color: '#F0F0F5' }} />
              <Bar dataKey="reviews" fill="#6366F1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Average Rating Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fill: '#8888A0', fontSize: 11 }} />
              <YAxis domain={[0, 5]} tick={{ fill: '#8888A0', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: '#1A1A25', border: '1px solid #2A2A3A', borderRadius: 8, color: '#F0F0F5' }} />
              <Line type="monotone" dataKey="avgRating" stroke="#22C55E" strokeWidth={2} dot={{ fill: '#22C55E', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Sentiment Breakdown</h3>
        <div className="flex gap-6">
          {sentimentData.map(s => (
            <div key={s.name} className="flex-1 rounded-lg p-4 text-center" style={{ background: `${s.color}10` }}>
              <div className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{s.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
