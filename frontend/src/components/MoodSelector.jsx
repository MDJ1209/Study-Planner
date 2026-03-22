import React from 'react';
import { FiSmile, FiTarget, FiCoffee, FiAlertCircle, FiHeart, FiZap } from 'react-icons/fi';

const moods = [
  { id: 'happy', icon: FiSmile, label: 'Happy', color: 'text-yellow-400' },
  { id: 'focused', icon: FiTarget, label: 'Focused', color: 'text-premium-accent' },
  { id: 'tired', icon: FiCoffee, label: 'Tired', color: 'text-orange-400' },
  { id: 'stressed', icon: FiAlertCircle, label: 'Stressed', color: 'text-rose-400' },
  { id: 'calm', icon: FiHeart, label: 'Calm', color: 'text-emerald-400' },
  { id: 'motivated', icon: FiZap, label: 'Motivated', color: 'text-purple-400' },
];

export default function MoodSelector({ currentMood, setMood }) {
  return (
    <div className="glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.1)]">
      <h2 className="text-xl font-semibold mb-4 text-slate-100">How are you feeling today?</h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {moods.map((m) => {
          const Icon = m.icon;
          const isActive = currentMood === m.id;
          return (
            <button
              key={m.id}
              onClick={() => setMood(m.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-slate-700/80 border border-slate-500 shadow-[0_0_15px_rgba(255,255,255,0.1)] scale-105' 
                  : 'bg-slate-800/40 border border-transparent hover:bg-slate-700/50 hover:scale-105'
              }`}
            >
              <Icon className={`text-2xl mb-2 ${m.color}`} />
              <span className="text-xs font-medium text-slate-300">{m.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
