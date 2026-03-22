import React from 'react';
import { FiPlayCircle } from 'react-icons/fi';

export default function PlaylistCard({ song, isPlaying, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full text-left flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
        isPlaying 
        ? 'bg-premium-accent/20 border-premium-accent shadow-[0_0_15px_rgba(56,189,248,0.2)]' 
        : 'bg-slate-800/40 border-slate-700/50 hover:bg-slate-700/60 hover:border-slate-500'
      }`}
    >
      <div className="flex flex-col overflow-hidden">
        <span className={`font-medium truncate ${isPlaying ? 'text-premium-accent' : 'text-slate-200'}`}>
          {song.title}
        </span>
        <span className="text-xs text-slate-400 truncate">
          {song.artist}
        </span>
      </div>
      <FiPlayCircle className={`text-xl flex-shrink-0 ml-2 ${isPlaying ? 'text-premium-accent' : 'text-slate-500'}`} />
    </button>
  );
}
