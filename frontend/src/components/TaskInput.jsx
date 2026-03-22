import React, { useState } from 'react';
import axios from 'axios';
import { FiPlus } from 'react-icons/fi';

export default function TaskInput({ fetchTasks, apiBase }) {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !duration) return;
    try {
      await axios.post(`${apiBase}/add-task`, { title, duration: parseInt(duration) });
      setTitle('');
      setDuration('');
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-6">
      <input
        type="text"
        placeholder="What do you want to study?"
        className="flex-1 bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-premium-accent focus:ring-1 focus:ring-premium-accent transition-all"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Mins (e.g. 30)"
        className="w-full sm:w-32 bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-premium-accent focus:ring-1 focus:ring-premium-accent transition-all"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <button 
        type="submit" 
        className="bg-premium-accent hover:bg-premium-accentHover text-slate-900 font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors duration-300"
      >
        <FiPlus /> Add
      </button>
    </form>
  );
}
