import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, ListFilter, MessageSquare, ClipboardList, Trash2, Check, X, FileMusic } from 'lucide-react';
import { DemoSubmission } from '../types';

export const DemoPortal: React.FC = () => {
  const [demos, setDemos] = useState<DemoSubmission[]>([]);
  const [activeTab, setActiveTab] = useState<'submit' | 'ar_panel'>('submit');

  // Form State
  const [artistName, setArtistName] = useState('');
  const [trackTitle, setTrackTitle] = useState('');
  const [genre, setGenre] = useState('Ambient');
  const [demoUrl, setDemoUrl] = useState('');
  const [message, setMessage] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // A&R state modifications
  const [reviewNote, setReviewNote] = useState<{ [id: string]: string }>({});

  // Seed default realistic demos on first-mount if empty
  useEffect(() => {
    const stored = localStorage.getItem('norex_demos');
    if (stored) {
      setDemos(JSON.parse(stored));
    } else {
      const defaultDemos: DemoSubmission[] = [
        {
          id: 'demo-1',
          artistName: 'Sorrow Glass',
          trackTitle: 'Silver Refractions',
          genre: 'Ambient',
          demoUrl: 'https://soundcloud.com/sorrowglass/silver-refractions-draft',
          message: 'Hello, Norex! I wrote this track using a custom physical modeling system designed to replicate glass bells. Inspired by Solon’s work on your label. Hope you like it!',
          status: 'reviewing',
          submittedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Really interesting bell synthesis. Let’s hear the full album.'
        },
        {
          id: 'demo-2',
          artistName: 'Deaf Loop',
          trackTitle: 'Filter Resonator',
          genre: 'Techno',
          demoUrl: 'https://soundcloud.com/deafloop/filter-resonator-master',
          message: 'Upbeat modular ambient techno with cascading delay networks. Peak time energy, ready for vinyl pressing.',
          status: 'pending',
          submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        }
      ];
      setDemos(defaultDemos);
      localStorage.setItem('norex_demos', JSON.stringify(defaultDemos));
    }
  }, []);

  const saveDemosToStorage = (updated: DemoSubmission[]) => {
    setDemos(updated);
    localStorage.setItem('norex_demos', JSON.stringify(updated));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!artistName || !trackTitle || !demoUrl) return;

    const newDemo: DemoSubmission = {
      id: `demo-${Date.now()}`,
      artistName,
      trackTitle,
      genre,
      demoUrl,
      message,
      status: 'pending',
      submittedAt: new Date().toISOString()
    };

    const updated = [newDemo, ...demos];
    saveDemosToStorage(updated);

    // Reset Form
    setArtistName('');
    setTrackTitle('');
    setGenre('Ambient');
    setDemoUrl('');
    setMessage('');
    setFormSuccess(true);

    setTimeout(() => {
      setFormSuccess(false);
    }, 5000);
  };

  const handleUpdateStatus = (id: string, status: DemoSubmission['status']) => {
    const updated = demos.map((d) => 
      d.id === id ? { ...d, status, notes: reviewNote[id] || d.notes } : d
    );
    saveDemosToStorage(updated);
  };

  const handleNoteChange = (id: string, text: string) => {
    setReviewNote((prev) => ({ ...prev, [id]: text }));
  };

  const handleSaveNote = (id: string) => {
    const text = reviewNote[id];
    if (text === undefined) return;
    const updated = demos.map((d) => 
      d.id === id ? { ...d, notes: text } : d
    );
    saveDemosToStorage(updated);
  };

  const handleDeleteDemo = (id: string) => {
    const filtered = demos.filter((d) => d.id !== id);
    saveDemosToStorage(filtered);
  };

  return (
    <div id="demo-submission-portal" className="bg-white/75 backdrop-blur-xl border border-slate-200 rounded-3xl p-6 shadow-sm shadow-slate-100/50">
      {/* Toggles */}
      <div className="flex space-x-1.5 p-1 bg-slate-100/60 rounded-2xl mb-6 w-full max-w-sm ml-auto mr-auto border border-slate-200/80">
        <button
          id="tab-demo-submit"
          onClick={() => setActiveTab('submit')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            activeTab === 'submit'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
              : 'text-slate-500 hover:text-sky-500'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>Demo Upload</span>
        </button>

        <button
          id="tab-demo-ar"
          onClick={() => setActiveTab('ar_panel')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            activeTab === 'ar_panel'
              ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50'
              : 'text-slate-500 hover:text-sky-500'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5" />
          <span>A&R Station ({demos.length})</span>
        </button>
      </div>

      {activeTab === 'submit' ? (
        /* Submission Form */
        <div>
          <div className="text-center mb-6">
            <h4 className="font-sans font-black text-slate-900 text-lg tracking-wide uppercase">Join Norex Records</h4>
            <p className="text-xs text-slate-600 font-sans max-w-md mx-auto mt-1 leading-relaxed">
              We screen submissions weekly for vinyl co-presses and digital distribution. Send us your unmastered, pristine WAV or SoundCloud drafts.
            </p>
          </div>

          {formSuccess ? (
            <div id="demo-success-banner" className="bg-sky-500/10 border border-sky-500/20 p-5 rounded-2xl flex flex-col items-center text-center animate-fade-in my-4">
              <CheckCircle2 className="w-10 h-10 text-sky-500 mb-2" />
              <h5 className="font-sans font-bold text-sky-600 text-sm">Demo Submitted Successfully</h5>
              <p className="text-slate-650 text-xs mt-1 max-w-xs font-sans leading-relaxed">
                Our A&R directors have received your frequencies. Check the **A&R Station** tab above to simulate reviewing and status processing!
              </p>
            </div>
          ) : (
            <form id="form-demo-submission" onSubmit={handleFormSubmit} className="space-y-4 max-w-xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">Artist Name *</label>
                  <input
                    id="input-demo-artist"
                    type="text"
                    required
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    placeholder="e.g. Neon Helix"
                    className="w-full px-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl font-sans text-sm text-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500/50 focus:border-sky-500/50 placeholder-slate-400"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">Track Title *</label>
                  <input
                    id="input-demo-title"
                    type="text"
                    required
                    value={trackTitle}
                    onChange={(e) => setTrackTitle(e.target.value)}
                    placeholder="e.g. Quartz Arpeggiations"
                    className="w-full px-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl font-sans text-sm text-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500/50 focus:border-sky-500/50 placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">Primary Style / Genre</label>
                  <select
                    id="select-demo-genre"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-sans text-sm text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500/50 focus:border-sky-500/50 cursor-pointer"
                  >
                    <option value="Ambient">Ambient / Field</option>
                    <option value="Techno">Modular Techno</option>
                    <option value="Deep House">Atmospheric House</option>
                    <option value="Neo-Classical">Neo-Classical</option>
                    <option value="Glitch">Glitch IDM</option>
                    <option value="Other">Other Electronic</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">Stream Link *</label>
                  <input
                    id="input-demo-url"
                    type="url"
                    required
                    value={demoUrl}
                    onChange={(e) => setDemoUrl(e.target.value)}
                    placeholder="SoundCloud, Dropbox, or Drive link"
                    className="w-full px-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl font-sans text-sm text-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500/50 focus:border-sky-500/50 placeholder-slate-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono font-bold text-slate-600 uppercase tracking-widest mb-1.5">Release Proposal & Philosophy</label>
                <textarea
                  id="textarea-demo-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about the physical hardware, algorithms, or emotional triggers used during production..."
                  className="w-full px-4 py-2.5 bg-white/80 border border-slate-200 rounded-xl font-sans text-sm text-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500/50 focus:border-sky-500/50 placeholder-slate-400 resize-none h-24"
                />
              </div>

              <button
                id="btn-demo-submit"
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-sky-400 to-cyan-500 hover:from-sky-350 hover:to-cyan-455 text-slate-950 rounded-full text-xs tracking-widest uppercase font-extrabold shadow-[0_4px_15px_rgba(56,189,248,0.25)] transition-all flex items-center justify-center space-x-2.5 ml-auto mr-auto cursor-pointer hover:scale-[1.02] active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Signal</span>
              </button>
            </form>
          )}
        </div>
      ) : (
        /* A&R Admin Dashboard */
        <div id="ar-admin-panel">
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200">
            <div>
              <h4 className="font-sans font-black text-slate-900 text-base tracking-wide uppercase">A&R Audition Core</h4>
              <p className="text-[10px] font-mono text-sky-600 uppercase tracking-wider font-semibold">Internal screening database</p>
            </div>
            
            <span className="bg-slate-100 border border-slate-200 text-slate-700 rounded-full text-[9px] font-mono font-bold px-2.5 py-1 uppercase tracking-wider">
              Label Authority Mode
            </span>
          </div>

          {demos.length === 0 ? (
            <p className="text-center text-slate-500 py-12 font-sans text-sm">No demos in database.</p>
          ) : (
            <div className="space-y-4">
              {demos.map((d) => {
                const statusColors = {
                  pending: 'bg-amber-100 text-amber-700 border-amber-200',
                  reviewing: 'bg-cyan-100 text-cyan-700 border-cyan-200',
                  accepted: 'bg-emerald-100 text-emerald-700 border-emerald-200',
                  declined: 'bg-rose-100 text-rose-700 border-rose-200',
                };

                return (
                  <div
                    key={d.id}
                    id={`demo-card-${d.id}`}
                    className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl transition shadow-sm"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2 mb-3">
                      <div>
                        <span className="text-[10px] font-mono text-slate-500">
                          {new Date(d.submittedAt).toLocaleDateString()} at {new Date(d.submittedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        <h5 className="font-sans font-bold text-slate-900 text-sm leading-snug mt-0.5">
                          {d.artistName} <span className="font-normal text-slate-550">&bull; {d.trackTitle}</span>
                        </h5>
                      </div>

                      <div className="flex items-center space-x-2">
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase border ${statusColors[d.status]}`}>
                          {d.status}
                        </span>
                        <span className="text-[9px] font-mono text-slate-600 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded uppercase tracking-wider">
                          {d.genre}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {d.message && (
                        <div className="text-slate-700 leading-relaxed font-sans text-xs bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <strong className="text-sky-600 block font-mono text-[9px] uppercase tracking-wider mb-0.5">Philosophy:</strong>
                          "{d.message}"
                        </div>
                      )}
                      
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                        <a
                          id={`link-demo-stream-${d.id}`}
                          href={d.demoUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-xs text-sky-650 font-mono hover:underline hover:text-sky-500 flex items-center space-x-1.5 min-w-0"
                        >
                          <FileMusic className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{d.demoUrl}</span>
                        </a>

                        <button
                          id={`btn-delete-demo-${d.id}`}
                          onClick={() => handleDeleteDemo(d.id)}
                          className="text-slate-400 hover:text-rose-500 transition ml-auto cursor-pointer"
                          title="Purge submission"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* A&R Direct Action Panels */}
                    <div className="mt-4 pt-3.5 border-t border-slate-200 flex flex-col gap-2.5 bg-slate-50/50 p-2.5 rounded-xl">
                      <div>
                        <label className="block text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-1.5 leading-none">Screening Review Notes (Persisted)</label>
                        <div className="flex gap-2">
                          <input
                            id={`input-demo-notes-${d.id}`}
                            type="text"
                            value={reviewNote[d.id] !== undefined ? reviewNote[d.id] : (d.notes || '')}
                            onChange={(e) => handleNoteChange(d.id, e.target.value)}
                            placeholder="Add evaluation, e.g. Perfect modular fidelity..."
                            className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500/5 focus:border-sky-500/5 text-slate-900 placeholder-slate-450"
                          />
                          <button
                            id={`btn-save-notes-${d.id}`}
                            onClick={() => handleSaveNote(d.id)}
                            className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-950 text-white rounded-lg text-[9px] font-mono font-bold uppercase tracking-wider transition cursor-pointer"
                          >
                            Save
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        <button
                          id={`btn-status-review-${d.id}`}
                          onClick={() => handleUpdateStatus(d.id, 'reviewing')}
                          className="px-3 py-1 bg-white border border-slate-200 hover:border-cyan-500/50 text-slate-650 hover:text-cyan-600 rounded-lg text-[9px] font-mono uppercase font-bold transition flex items-center gap-1 active:scale-95 shadow-sm cursor-pointer"
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>Reviewing</span>
                        </button>

                        <button
                          id={`btn-status-accept-${d.id}`}
                          onClick={() => handleUpdateStatus(d.id, 'accepted')}
                          className="px-3 py-1 bg-white border border-slate-200 hover:border-emerald-500/50 text-slate-650 hover:text-emerald-600 rounded-lg text-[9px] font-mono uppercase font-bold transition flex items-center gap-1 active:scale-95 shadow-sm cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          <span>Accept</span>
                        </button>

                        <button
                          id={`btn-status-decline-${d.id}`}
                          onClick={() => handleUpdateStatus(d.id, 'declined')}
                          className="px-3 py-1 bg-white border border-slate-200 hover:border-rose-500/50 text-slate-650 hover:text-rose-600 rounded-lg text-[9px] font-mono uppercase font-bold transition flex items-center gap-1 active:scale-95 shadow-sm cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                          <span>Decline</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
