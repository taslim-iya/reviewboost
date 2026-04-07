import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Star, Send, BarChart3, Megaphone, Settings, QrCode, MessageSquare, Shield, Zap } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Reviews from './pages/Reviews';
import RequestReview from './pages/RequestReview';
import Campaigns from './pages/Campaigns';
import Analytics from './pages/Analytics';
import ReputationMonitor from './pages/ReputationMonitor';
import ResponseAI from './pages/ResponseAI';
import QRGenerator from './pages/QRGenerator';
import WidgetBuilder from './pages/WidgetBuilder';
import SettingsPage from './pages/Settings';

const NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/clients', icon: Users, label: 'Clients' },
  { to: '/reviews', icon: Star, label: 'Reviews' },
  { to: '/request', icon: Send, label: 'Request Reviews' },
  { to: '/campaigns', icon: Megaphone, label: 'Campaigns' },
  { to: '/reputation', icon: Shield, label: 'Reputation' },
  { to: '/responses', icon: MessageSquare, label: 'AI Responses' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/qr', icon: QrCode, label: 'QR & NFC' },
  { to: '/widget', icon: Zap, label: 'Review Widget' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

function Sidebar() {
  const location = useLocation();
  return (
    <aside className="fixed left-0 top-0 h-full w-[220px] border-r flex flex-col z-50" style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}>
      <div className="p-5 border-b" style={{ borderColor: 'var(--border)' }}>
        <h1 className="text-lg font-bold" style={{ color: 'var(--accent-light)' }}>ReviewBoost</h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Reputation Management</p>
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {NAV.map(item => {
          const active = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to));
          return (
            <NavLink key={item.to} to={item.to} className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors" style={{ background: active ? 'rgba(99,102,241,0.15)' : 'transparent', color: active ? 'var(--accent-light)' : 'var(--text-secondary)' }}>
              <item.icon size={16} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
      <div className="p-4 border-t text-xs" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
        Built by Taslim
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Sidebar />
      <main className="ml-[220px] min-h-screen p-8" style={{ background: 'var(--bg)' }}>
        <div className="max-w-[1200px] mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/request" element={<RequestReview />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reputation" element={<ReputationMonitor />} />
            <Route path="/responses" element={<ResponseAI />} />
            <Route path="/qr" element={<QRGenerator />} />
            <Route path="/widget" element={<WidgetBuilder />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
}
