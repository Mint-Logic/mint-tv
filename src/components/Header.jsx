import React, { useState, useEffect } from 'react';
import mintTvLogo from '../assets/mint-tv-logo.png';

export function Header({
  activeMode = 'tv',
  onToggleMode,
  onOpenSearch,
  onOpenProfile,
  hasSeenProfileOnboarding,
}) {
  const [profileName, setProfileName] = useState('TV Collector');
  const [customPhoto, setCustomPhoto] = useState('');

  useEffect(() => {
    const loadProfile = () => {
      const savedName = localStorage.getItem('mint_tv_user_name') || 'TV Collector';
      const savedPhoto = localStorage.getItem('mint_tv_user_photo') || '';
      setProfileName(savedName);
      setCustomPhoto(savedPhoto);
    };

    loadProfile();

    window.addEventListener('mint_tv_profile_update', loadProfile);
    return () => window.removeEventListener('mint_tv_profile_update', loadProfile);
  }, []);

  const initials =
    profileName
      .trim()
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('') || 'TV';

  return (
    <header
      style={{
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 8px)',
        height: 'calc(48px + env(safe-area-inset-top, 0px))',
      }}
      className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-800 bg-[#0F172A] px-3.5 pb-2 transition-all box-border"
    >
      {/* Brand Logo */}
      <div className="flex items-center shrink-0">
        <img
          src={mintTvLogo}
          alt="Mint TV"
          className="h-7 w-auto max-w-[120px] object-contain drop-shadow-[0_0_8px_rgba(140,250,150,0.25)]"
        />
      </div>

      {/* Mode Switcher: TV | Movies */}
      <div className="flex items-center rounded-lg bg-slate-900/90 p-0.5 border border-slate-800">
        <button
          type="button"
          onClick={() => onToggleMode('tv')}
          className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${
            activeMode === 'tv'
              ? 'bg-[#8CFA96] text-slate-950 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          TV
        </button>
        <button
          type="button"
          onClick={() => onToggleMode('movies')}
          className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-all ${
            activeMode === 'movies'
              ? 'bg-[#8CFA96] text-slate-950 shadow-sm'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Movies
        </button>
      </div>

      {/* Action Controls & Profile Avatar */}
      <div className="flex items-center space-x-2.5 shrink-0">
        <button
          onClick={onOpenSearch}
          aria-label={activeMode === 'tv' ? 'Add Show' : 'Add Movie'}
          className="flex items-center space-x-1 rounded-md border border-[#8CFA96] bg-[#8CFA96]/15 px-2.5 py-1 text-xs font-black text-[#8CFA96] hover:bg-[#8CFA96] hover:text-slate-950 transition-all focus:outline-none focus:ring-2 focus:ring-[#8CFA96]"
        >
          <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
          </svg>
          <span>{activeMode === 'tv' ? 'Add Show' : 'Add Movie'}</span>
        </button>

        <button
          onClick={onOpenProfile}
          title="Dashboard & Settings"
          aria-label="Dashboard & Settings"
          className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#8CFA96] bg-slate-900 text-xs font-black text-[#8CFA96] shadow-sm hover:border-[#8CFA96] focus:outline-none focus:ring-2 focus:ring-[#8CFA96] transition-all"
        >
          {customPhoto ? (
            <img src={customPhoto} alt="Profile Avatar" className="h-full w-full object-cover rounded-full" />
          ) : (
            <span className="leading-none">{initials}</span>
          )}

          {/* PULSING ONBOARDING BADGE */}
          {!hasSeenProfileOnboarding && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8CFA96] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#8CFA96] border-2 border-[#0F172A]" />
            </span>
          )}
        </button>
      </div>
    </header>
  );
}