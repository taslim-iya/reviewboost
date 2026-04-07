import { useState } from 'react';
import { QrCode, Download, Copy, Check, Smartphone } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

export default function QRGenerator() {
  const { clients } = useAppStore();
  const [selectedClient, setSelectedClient] = useState('');
  const [platform, setPlatform] = useState('google');
  const [copied, setCopied] = useState(false);

  const client = clients.find(c => c.id === selectedClient);
  const reviewUrl = platform === 'google' && client?.googlePlaceId
    ? `https://search.google.com/local/writereview?placeid=${client.googlePlaceId}`
    : `https://uk.trustpilot.com/evaluate/${client?.businessName.toLowerCase().replace(/\s+/g, '-') || 'business'}`;

  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(reviewUrl)}`;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold" style={{ color: 'var(--text)' }}>QR & NFC Generator</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Create QR codes and NFC card configs for in-store review collection</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h3 className="text-sm font-semibold mb-4" style={{ color: 'var(--text)' }}>QR Code Generator</h3>
            <div className="space-y-3">
              <select value={selectedClient} onChange={e => setSelectedClient(e.target.value)} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="">Select client...</option>
                {clients.map(c => <option key={c.id} value={c.id}>{c.businessName}</option>)}
              </select>
              <select value={platform} onChange={e => setPlatform(e.target.value)} className="w-full rounded-lg px-3 py-2 text-sm border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="google">Google Reviews</option>
                <option value="trustpilot">Trustpilot</option>
                <option value="facebook">Facebook</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>NFC Card Setup</h3>
            <div className="rounded-lg p-4" style={{ background: 'var(--surface-2)' }}>
              <div className="flex items-center gap-3 mb-3">
                <Smartphone size={20} style={{ color: 'var(--accent-light)' }} />
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--text)' }}>NFC Review Card</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Program NFC tags with the review URL below</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input readOnly value={reviewUrl} className="flex-1 rounded-lg px-3 py-2 text-xs border" style={{ background: 'var(--bg)', borderColor: 'var(--border)', color: 'var(--text)' }} />
                <button onClick={() => { navigator.clipboard.writeText(reviewUrl); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="px-3 py-2 rounded-lg text-xs" style={{ background: 'var(--accent)', color: '#fff' }}>
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <p className="text-xs mt-3" style={{ color: 'var(--text-secondary)' }}>
                Use apps like NFC Tools (iOS/Android) to write this URL to an NFC sticker or card. Place at the counter or on business cards.
              </p>
            </div>
          </div>

          <div className="rounded-xl p-6 border" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--text)' }}>Print-Ready Assets</h3>
            <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>Generate table tent cards, counter stands, and receipt inserts with the QR code.</p>
            <div className="grid grid-cols-3 gap-2">
              {['Table Tent', 'Counter Card', 'Receipt Insert'].map(item => (
                <div key={item} className="rounded-lg p-3 text-center border cursor-pointer hover:border-[var(--accent)]" style={{ background: 'var(--surface-2)', borderColor: 'var(--border)' }}>
                  <QrCode size={20} className="mx-auto mb-2" style={{ color: 'var(--accent-light)' }} />
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl p-6 border flex flex-col items-center justify-center" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
          {selectedClient ? (
            <>
              <div className="bg-white rounded-xl p-6 mb-4">
                <img src={qrApiUrl} alt="QR Code" className="w-[250px] h-[250px]" />
              </div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--text)' }}>{client?.businessName}</p>
              <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>Scan to leave a review on {platform}</p>
              <a href={qrApiUrl} download={`${client?.businessName}-qr.png`} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium" style={{ background: 'var(--accent)', color: '#fff' }}>
                <Download size={16} /> Download QR Code
              </a>
            </>
          ) : (
            <div className="text-center">
              <QrCode size={48} className="mx-auto mb-4" style={{ color: 'var(--text-secondary)', opacity: 0.3 }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Select a client to generate QR code</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
