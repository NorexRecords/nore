import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Persist newsletter lead locally
    const existing = localStorage.getItem('norex_newsletter_leads') || '[]';
    const list = JSON.parse(existing);
    list.push({ email, subscribedAt: new Date().toISOString() });
    localStorage.setItem('norex_newsletter_leads', JSON.stringify(list));

    setSuccess(true);
    setEmail('');

    setTimeout(() => {
      setSuccess(false);
    }, 4500);
  };

  return (
    <div id="newsletter-section" className="bg-white/70 backdrop-blur-xl border border-slate-200 rounded-3xl p-6 shadow-sm max-w-2xl mx-auto text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-300 via-sky-500 to-sky-300" />
      
      {success ? (
        <div id="newsletter-success" className="flex flex-col items-center justify-center p-4 animate-fade-in">
          <CheckCircle className="w-8 h-8 text-sky-500 mb-2" />
          <h5 className="font-sans font-bold text-slate-900 text-sm uppercase tracking-wider">Signal Sync Complete</h5>
          <p className="text-slate-600 font-sans text-xs mt-1">
            You have successfully connected with the Norex monthly broadcast catalog.
          </p>
        </div>
      ) : (
        <form id="form-newsletter" onSubmit={handleSubscribe} className="space-y-3">
          <div className="space-y-1">
            <h4 className="font-sans font-black text-slate-900 text-sm uppercase tracking-wider leading-none">Subscribe to Catalog</h4>
            <p className="text-sky-600 font-sans text-[11px] uppercase tracking-widest font-bold mt-1">Receive physical release alerts & upcoming showcases</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2.5 max-w-md mx-auto pt-1">
            <div className="relative w-full">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                id="input-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="frequencies@yourdomain.com"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-mono text-slate-950 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-all"
              />
            </div>
            
            <button
              id="btn-newsletter-subscribe"
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-955 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition shadow-sm active:scale-95 cursor-pointer"
            >
              Subscribe
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
