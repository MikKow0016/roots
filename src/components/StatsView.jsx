import React, { useState, useEffect } from 'react';

// Funkcja pomocnicza do pobrania dzisiejszej daty w formacie YYYY-MM-DD
const getTodayString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const StatsView = ({ dailyStats, onUpdateStat, setView }) => {
  const todayString = getTodayString();
  const todayStats = dailyStats[todayString] || {};

  // Wewnętrzny stan dla pól formularza, inicjalizowany danymi z propsów
  const [wakeUp, setWakeUp] = useState(todayStats.wakeUp || '');
  const [sleepTime, setSleepTime] = useState(todayStats.sleepTime || '');
  const [calories, setCalories] = useState(todayStats.calories || '');

  // Aktualizuj stan wewnętrzny, jeśli dane z propsów się zmienią
  useEffect(() => {
    const newTodayStats = dailyStats[todayString] || {};
    setWakeUp(newTodayStats.wakeUp || '');
    setSleepTime(newTodayStats.sleepTime || '');
    setCalories(newTodayStats.calories || '');
  }, [dailyStats, todayString]);

  // Funkcja wywoływana przy utracie fokusu z pola input
  const handleBlur = (metric, value) => {
    onUpdateStat(todayString, metric, value);
  };

  const inputStyle = "w-full p-2 border-2 border-black focus:outline-none focus:bg-yellow-300";

  return (
    <div className="border-4 border-black p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-black">STATYSTYKI DNIA</h1>
        {/* Nawigacja do przełączania widoków */}
        <div className="flex gap-2">
          <button onClick={() => setView('grid')} className="p-2 bg-gray-200 font-bold border-2 border-black">NAWYKI</button>
          <button onClick={() => setView('stats')} className="p-2 bg-yellow-300 font-bold border-2 border-black">STATYSTYKI</button>
        </div>
      </div>
      
      <div className="space-y-4 max-w-sm">
        <div>
          <label className="font-bold mb-1 block">GODZINA OBUDZENIA</label>
          <input 
            type="time" 
            value={wakeUp}
            onChange={(e) => setWakeUp(e.target.value)}
            onBlur={(e) => handleBlur('wakeUp', e.target.value)}
            className={inputStyle} 
          />
        </div>
        <div>
          <label className="font-bold mb-1 block">GODZINA ZAŚNIĘCIA</label>
          <input 
            type="time" 
            value={sleepTime}
            onChange={(e) => setSleepTime(e.target.value)}
            onBlur={(e) => handleBlur('sleepTime', e.target.value)}
            className={inputStyle}
          />
        </div>
        <div>
          <label className="font-bold mb-1 block">SPOŻYTE KALORIE</label>
          <input 
            type="number" 
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            onBlur={(e) => handleBlur('calories', e.target.value)}
            placeholder="np. 2000"
            className={inputStyle}
          />
        </div>
      </div>
    </div>
  );
};

export default StatsView;