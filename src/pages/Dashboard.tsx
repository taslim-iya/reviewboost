import { Star, Send, Users, TrendingUp, ArrowUp, ArrowDown, MessageSquare, Eye } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#22C55E', '#6366F1', '#F59E0B', '#EF4444', '#06B6D4'];

export default function Dashboard() {
  const { clients, reviews, reviewRequests, campaigns } = useAppStore();

  const totalReviews = reviews.length;
  const avgRating = totalReviews ? (reviews.reduce((a, r) => a + r.rating, 0) / totalReviews).toFixed(1) : '0.0';
  const pendingRequests = reviewRequests.filter(r => r.status === 'pending' || r.status === 'sent').length;
  const completedRequests = reviewRequests.filter(r => r.status === 'completed').length;
  const conversionRate = reviewRequests.length ? ((completedRequests / reviewRequests.length) * 100).toFixed(0) : '0';
  const positiveReviews = reviews.filter(r => r.sentiment === 'positive').length;
  const negativeReviews = reviews.filter(r => r.sentiment === 'negative').length;
  const unreplied = reviews.filter(r => !r.replied).length;

  const ratingDist = [5, 4, 3, 2, 1].map(r => ({
    name: `${r}★`,
    count: reviews.filter(rev => rev.rating === r).length,
  }));

  const platformDist = ['google', 'trustpilot', 'facebook', 'yelp'].map(p => ({
    name: p.charAt(0).toUpperCase() + p.slice(1),
    value: reviews.filter(r => r.platform === p).length,
  })).filter(p => p.value > 0);

  const stats = [
    { label: 'Total Reviews', value: totalReviews, icon: Star, color: '#F59E0B' },
    { label: 'Average Rating', value: avgRating, icon: TrendingUp, color: '#22C55E' },
    { label: 'Active Clients', value: clients.length, icon: Users, color: '#6366F1' },
    { label: 'Pending Requests', value: pendingRequests, icon: Send, color: '#06B6D4' },
    { label: 'Conversion Rate', value: `${conversionRate}%`, icon: ArrowUp, color: '#8B5CF6' },
    { label: 'Unreplied Reviews', value: unreplied, icon: MessageSquare, color: unreplied > 0 ? '#EF4444' : '#22C55E' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Your reputation management overview</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map(s => (
          <div key={s.label} className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <s.icon size={16} style={{ color: s.color }} />
            </div>
            <div className="text-2xl font-bold" style={{ color: 'var(--text)' }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Rating Distribution</h3>
          {totalReviews > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ratingDist}>
                <XAxis dataKey="name" tick={{ fill: '#8888A0', fontSize: 12 }} />
                <YAxis tick={{ fill: '#8888A0', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: '#1A1A25', border: '1px solid #2A2A3A', borderRadius: 8, color: '#F0F0F5' }} />
                <Bar dataKey="count" fill="#6366F1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-sm" style={{ color: 'var(--text-secondary)' }}>
              No reviews yet — add clients and start collecting!
            </div>
          )}
        </div>

        <div className="rounded-xl p-5 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Reviews by Platform</h3>
          {platformDist.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={platformDist} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={({ name, value }) => `${name} (${value})`}>
                  {platformDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1A1A25', border: '1px solid #2A2A3A', borderRadius: 8, color: '#F0F0F5' }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-sm" style={{ color: 'var(--text-secondary)' }}>
              Platform data will appear as reviews come in
            </div>
          )}
        </div>
      </div>

      {/* Services offered */}
      <div className="mt-8 rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>Services You Can Offer</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { title: 'Review Collection', desc: 'SMS, email & QR code campaigns to collect 5-star reviews', icon: Star },
            { title: 'Reputation Monitoring', desc: 'Track reviews across Google, Trustpilot, Facebook, Yelp', icon: Eye },
            { title: 'AI Response Generation', desc: 'Auto-generate professional replies to reviews', icon: MessageSquare },
            { title: 'Review Widget', desc: 'Embeddable widget for client websites showing best reviews', icon: TrendingUp },
            { title: 'QR & NFC Cards', desc: 'Physical cards for in-store review collection', icon: Send },
            { title: 'Analytics & Reporting', desc: 'White-label monthly reports for clients', icon: ArrowUp },
          ].map(s => (
            <div key={s.title} className="rounded-lg p-4 border" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
              <s.icon size={18} className="mb-2" style={{ color: 'var(--accent-light)' }} />
              <h4 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>{s.title}</h4>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
