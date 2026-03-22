import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MoodSelector from './MoodSelector';
import TaskInput from './TaskInput';
import TaskList from './TaskList';
import StudySuggestion from './StudySuggestion';
import MusicPlayer from './MusicPlayer';
import { FiBookOpen } from 'react-icons/fi';

const API_BASE = 'https://study-planner-e1sg.vercel.app';

function Dashboard() {
  const [mood, setMood] = useState('focused');
  const [language, setLanguage] = useState('english');
  const [tasks, setTasks] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [playlist, setPlaylist] = useState([]);
  
  const fetchTasks = async () => {
    try {
        const res = await axios.get(`${API_BASE}/tasks`);
        setTasks(res.data);
    } catch (err) { console.error('Error fetching tasks', err); }
  };

  useEffect(() => {
    const fetchMoodData = async () => {
      try {
        await axios.post(`${API_BASE}/mood`, { mood });
        const schedRes = await axios.get(`${API_BASE}/schedule?mood=${mood}`);
        setSchedule(schedRes.data);
        const playRes = await axios.get(`${API_BASE}/playlist/${mood}?language=${language}`);
        setPlaylist(playRes.data);
      } catch (err) { console.error('Error fetching mood data', err); }
    };
    fetchMoodData();
  }, [mood, language]);

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl animate-fade-in text-white">
      <header className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3 drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]">
          <FiBookOpen className="text-premium-accent" />
          Smart Study Planner
        </h1>
        <p className="text-slate-400 text-lg">Your personalized study space tailored to your mood.</p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 flex flex-col gap-6">
            <MoodSelector currentMood={mood} setMood={setMood} />
            <div className="glass rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.15)]">
               <h2 className="text-2xl font-semibold mb-6 flex items-center text-premium-accent">
                 <span className="bg-premium-accent/20 p-2 rounded-lg mr-3 text-premium-accent">📝</span>
                 Your Tasks
               </h2>
               <TaskInput fetchTasks={fetchTasks} apiBase={API_BASE} />
               <TaskList tasks={tasks} fetchTasks={fetchTasks} apiBase={API_BASE} />
            </div>
        </div>
        
        <div className="lg:col-span-5 flex flex-col gap-6">
            <StudySuggestion schedule={schedule} mood={mood} />
            <MusicPlayer playlist={playlist} mood={mood} language={language} setLanguage={setLanguage} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
