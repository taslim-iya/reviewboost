import { useState } from 'react';
import { Send, Mail, Phone, Copy, Check } from 'lucide-react';
import { useAppStore, type ReviewPlatform } from '@/store/appStore';

const TEMPLATES = {
  sms: `Hi {name}! Thank you for choosing {business}. We'd really appreciate a quick review — it helps us a lot! {link}`,
  email: `Dear {name},\n\nThank you for visiting {business}. We hope you had a great experience!\n\nWould you mind taking 30 seconds to leave us a review? It really helps other customers find us.\n\n{link}\n\nThank you!\n{business} Team`,
  whatsapp: `Hey {name}! 👋 Thanks for visiting {business}. If you had a good experience, we'd love a quick review! It only takes 30 seconds: {link}`,
};

export default function RequestReview() {
  const { clients, addReviewRequest } = useAppStore();
  const [selectedClient, setSelectedClient] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [platform, setPlatform] = useState<ReviewPlatform>('google');
  const [method, setMethod] = useState<'sms' | 'email' | 'whatsapp'>('sms');
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);

  const client = clients.find(c => c.id === selectedClient);
  const reviewLink = platform === 'google' && client?.googlePlaceId
    ? `https://search.google.com/local/writereview?placeid=${client.googlePlaceId}`
    : platform === 'trustpilot' ? `https://uk.trustpilot.com/evaluate/${client?.businessName.toLowerCase().replace(/\s+/g, '-')}`
    : '#';

  const message = TEMPLATES[method]
    .replace(/{name}/g, customerName || 'there')
    .replace(/{business}/g, client?.businessName || 'our business')
    .replace(/{link}/g, reviewLink);

  const handleSend = () => {
    if (!selectedClient || !customerName) return;
    addReviewRequest({
      id: crypto.randomUUID(),
      clientId: selectedClient,
      customerName,
      customerEmail,
      customerPhone,
      platform,
      sentAt: new Date().toISOString(),
      status: 'sent',
      reviewUrl: reviewLink,
      reminderCount: 0,
    });
    setSent(true);
    setTimeout(() => { setSent(false); setCustomerName(''); setCustomerEmail(''); setCustomerPhone(''); }, 2000);
  };

  const copyMessage = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>Request Reviews</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Send review requests to your clients' customers</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-xl p-6 border space-y-4" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div>
            <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Client *</label>
            <select value={selectedClient} onChange={e => setSelectedClient(e.target.value)} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
              <option value="">Select client...</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.businessName}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Customer Name *</label>
            <input value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="John Smith" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Email</label>
              <input value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} placeholder="john@email.com" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Phone</label>
              <input value={customerPhone} onChange={e => setCustomerPhone(e.target.value)} placeholder="+44 7700 123456" className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Platform</label>
              <select value={platform} onChange={e => setPlatform(e.target.value as ReviewPlatform)} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="google">Google</option>
                <option value="trustpilot">Trustpilot</option>
                <option value="facebook">Facebook</option>
                <option value="yelp">Yelp</option>
              </select>
            </div>
            <div>
              <label className="text-xs mb-1 block" style={{ color: 'var(--text-secondary)' }}>Method</label>
              <select value={method} onChange={e => setMethod(e.target.value as any)} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="sms">SMS</option>
                <option value="email">Email</option>
                <option value="whatsapp">WhatsApp</option>
              </select>
            </div>
          </div>
          <button onClick={handleSend} disabled={!selectedClient || !customerName} className="w-full py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-50" style={{ background: sent ? '#22C55E' : 'var(--accent)', color: '#fff' }}>
            {sent ? <><Check size={16} /> Sent!</> : <><Send size={16} /> Send Request</>}
          </button>
        </div>

        <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold" style={{ color: 'var(--text)' }}>Message Preview</h3>
            <button onClick={copyMessage} className="text-xs flex items-center gap-1 px-2 py-1 rounded" style={{ color: copied ? '#22C55E' : 'var(--accent-light)' }}>
              {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="rounded-lg p-4 text-sm whitespace-pre-wrap" style={{ background: 'var(--bg)', color: 'var(--text)', lineHeight: 1.6 }}>
            {message}
          </div>
        </div>
      </div>
    </div>
  );
}
