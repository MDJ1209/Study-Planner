import React, { useState, useEffect } from 'react';
import { FiMusic, FiLoader } from 'react-icons/fi';
import PlaylistCard from './PlaylistCard';

export default function MusicPlayer({ playlist, mood, language, setLanguage }) {
  const [currentSong, setCurrentSong] = useState(null);

  useEffect(() => {
    if (playlist && playlist.length > 0) {
      setCurrentSong(playlist[0]);
    } else {
      setCurrentSong(null);
    }
  }, [playlist]);

  return (
    <div className="glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.1)] flex flex-col h-full min-h-[400px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold flex items-center text-premium-accent">
          <span className="bg-premium-accent/20 p-2 rounded-lg mr-3 text-premium-accent">
            <FiMusic />
          </span>
          Mood Playlist
        </h2>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-slate-800 text-slate-200 text-sm border border-slate-600 rounded-lg px-2 py-1 focus:outline-none focus:border-premium-accent transition-colors cursor-pointer"
        >
          <option value="english">English</option>
          <option value="telugu">Telugu</option>
          <option value="hindi">Hindi</option>
        </select>
      </div>
      
      {/* Player Area */}
      <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg border border-slate-700 mb-6 relative group transform transition-transform hover:scale-[1.02] duration-300">
        {!currentSong ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
            <FiLoader className="text-3xl mb-2 animate-spin" />
            <p className="text-sm">Fetching {mood} beats...</p>
          </div>
        ) : (
          <iframe 
            key={currentSong.embed}
            src={`${currentSong.embed}?autoplay=1`} 
            title={currentSong.title}
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="w-full h-full absolute inset-0"
          ></iframe>
        )}
      </div>

      {/* Playlist Tracks */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-2 max-h-[250px]">
        {playlist && playlist.length > 0 ? (
          playlist.map((song, idx) => (
            <PlaylistCard 
              key={idx} 
              song={song} 
              isPlaying={currentSong?.embed === song.embed}
              onClick={() => setCurrentSong(song)}
            />
          ))
        ) : (
          <p className="text-slate-500 text-sm italic text-center py-4">
            No songs found for this mood.
          </p>
        )}
      </div>
    </div>
  );
}
