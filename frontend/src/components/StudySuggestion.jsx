import React from 'react';
import { FiCalendar, FiClock } from 'react-icons/fi';

export default function StudySuggestion({ schedule, mood }) {
  if (!schedule || schedule.length === 0) {
    return null;
  }

  return (
    <div className="glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.1)]">
      <h2 className="text-xl font-semibold mb-6 flex items-center text-premium-accent">
        <span className="bg-premium-accent/20 p-2 rounded-lg mr-3 text-premium-accent">
          <FiCalendar />
        </span>
        Suggested Schedule
      </h2>
      <p className="text-slate-400 text-sm mb-4">
        Based on your <span className="text-white capitalize font-medium">{mood}</span> mood, here is an optimized plan:
      </p>
      <div className="space-y-3">
        {schedule.map((item, idx) => (
          <div 
            key={idx} 
            className={`flex items-center justify-between p-4 rounded-xl border ${
              item.type === 'study' ? 'bg-indigo-900/30 border-indigo-500/30' : 'bg-emerald-900/30 border-emerald-500/30'
            }`}
          >
            <div className="flex flex-col">
              <span className={`font-medium ${item.type === 'study' ? 'text-indigo-200' : 'text-emerald-200'}`}>
                {item.activity}
              </span>
              <span className="text-xs text-slate-400 mt-1 uppercase tracking-wider">
                {item.type}
              </span>
            </div>
            <div className="flex items-center gap-1 font-mono text-slate-300 bg-slate-900/50 px-3 py-1 rounded-lg">
              <FiClock className="text-premium-accent" /> {item.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
