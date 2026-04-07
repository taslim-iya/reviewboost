import { Shield, TrendingUp, TrendingDown, Minus, Star, AlertCircle } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

export default function ReputationMonitor() {
  const { clients, reviews } = useAppStore();

  const clientScores = clients.map(c => {
    const cr = reviews.filter(r => r.clientId === c.id);
    const avg = cr.length ? cr.reduce((a, r) => a + r.rating, 0) / cr.length : 0;
    const recent = cr.filter(r => new Date(r.date) > new Date(Date.now() - 30 * 86400000));
    const recentAvg = recent.length ? recent.reduce((a, r) => a + r.rating, 0) / recent.length : avg;
    const trend = recentAvg > avg ? 'up' : recentAvg < avg ? 'down' : 'stable';
    const negatives = cr.filter(r => r.sentiment === 'negative').length;
    const unreplied = cr.filter(r => !r.replied).length;
    const responseRate = cr.length ? ((cr.filter(r => r.replied).length / cr.length) * 100) : 0;
    const score = Math.min(100, Math.round(avg * 20 * (1 + responseRate / 200)));
    return { client: c, avg, total: cr.length, trend, score, negatives, unreplied, responseRate };
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Reputation Monitor</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Track and protect your clients' online reputation</p>
      </div>

      {clientScores.length === 0 ? (
        <div className="rounded-xl border p-12 text-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <Shield size={40} className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.5 }} />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Add clients and reviews to see reputation scores.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {clientScores.map(({ client, avg, total, trend, score, negatives, unreplied, responseRate }) => (
            <div key={client.id} className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold" style={{ color: 'var(--text)' }}>{client.businessName}</h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>{client.category} • {client.address}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-2xl font-bold" style={{ color: score >= 80 ? '#22C55E' : score >= 50 ? '#F59E0B' : '#EF4444' }}>{score}</div>
                    <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Score</div>
                  </div>
                  {trend === 'up' ? <TrendingUp size={20} style={{ color: '#22C55E' }} /> : trend === 'down' ? <TrendingDown size={20} style={{ color: '#EF4444' }} /> : <Minus size={16} style={{ color: 'var(--text-secondary)' }} />}
                </div>
              </div>
              <div className="grid grid-cols-5 gap-4 mt-4">
                {[
                  { label: 'Avg Rating', value: avg.toFixed(1), icon: Star },
                  { label: 'Total Reviews', value: total },
                  { label: 'Response Rate', value: `${responseRate.toFixed(0)}%` },
                  { label: 'Negative', value: negatives, alert: negatives > 0 },
                  { label: 'Unreplied', value: unreplied, alert: unreplied > 0 },
                ].map(m => (
                  <div key={m.label} className="rounded-lg p-3" style={{ background: 'var(--surface-2)' }}>
                    <div className="text-xs mb-1" style={{ color: 'var(--text-secondary)' }}>{m.label}</div>
                    <div className="text-lg font-semibold flex items-center gap-1" style={{ color: m.alert ? '#EF4444' : 'var(--text)' }}>
                      {m.value} {m.alert && <AlertCircle size={14} />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
