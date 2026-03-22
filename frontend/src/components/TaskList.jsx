import React from 'react';
import axios from 'axios';
import { FiTrash2, FiClock, FiCheck } from 'react-icons/fi';

export default function TaskList({ tasks, fetchTasks, apiBase }) {
  
  const toggleComplete = async (task) => {
    try {
      await axios.put(`${apiBase}/tasks/${task.id}`, { completed: !task.completed });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const decodeDelete = async (id) => {
    try {
      await axios.delete(`${apiBase}/tasks/${id}`);
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-slate-500 italic">
        No tasks yet. Add one above!
      </div>
    );
  }

  return (
    <ul className="space-y-3 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
      {tasks.map(task => (
        <li key={task.id} className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${task.completed ? 'bg-slate-800/30 border-slate-700/50 opacity-60' : 'bg-slate-800/80 border-slate-600'}`}>
          <div className="flex items-center gap-4 flex-1">
            <button 
              onClick={() => toggleComplete(task)}
              className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300 min-w-6 ${task.completed ? 'bg-premium-accent border-premium-accent text-slate-900' : 'border-slate-500 hover:border-premium-accent'}`}
            >
              {task.completed && <FiCheck className="text-sm" />}
            </button>
            <div className={`flex flex-col ${task.completed ? 'line-through text-slate-400' : 'text-slate-200'}`}>
              <span className="font-medium text-[15px] sm:text-lg">{task.title}</span>
              <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                <FiClock /> {task.duration} min
              </span>
            </div>
          </div>
          <button 
            onClick={() => decodeDelete(task.id)}
            className="text-slate-500 hover:text-rose-400 transition-colors duration-300 p-2"
          >
            <FiTrash2 />
          </button>
        </li>
      ))}
    </ul>
  );
}
