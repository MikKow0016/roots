import { useState } from 'react';
import HabitGrid from './components/HabitGrid.jsx';
import Sidebar from './components/Sidebar.jsx';
import StatsView from './components/StatsView.jsx';

// Paleta kolorów dla grup w stylu brutalistycznym
const BRUTALIST_PALETTE = ['bg-yellow-300', 'bg-lime-300', 'bg-cyan-300', 'bg-orange-400', 'bg-red-500'];

// Dane początkowe z przypisanymi grupami i kolorami
const initialGroups = [
  { id: 'group-1', name: 'ZDROWIE', color: BRUTALIST_PALETTE[0] },
  { id: 'group-2', name: 'PRACA', color: BRUTALIST_PALETTE[1] },
];

const initialHabits = [
  { id: 1, groupId: 'group-1', name: 'ĆWICZENIA', completedDates: [] },
  { id: 2, groupId: 'group-2', name: 'NAUKA REACTA', completedDates: [] },
  { id: 3, groupId: 'group-1', name: 'PICIE WODY', completedDates: [] },
];

function App() {
  const [groups, setGroups] = useState(initialGroups);
  const [habits, setHabits] = useState(initialHabits);
  
  // Stan do zarządzania aktywnym widokiem
  const [view, setView] = useState('grid'); // 'grid' lub 'stats'

  // Stan do przechowywania dziennych statystyk
  const [dailyStats, setDailyStats] = useState({
    '2025-08-05': { wakeUp: '07:00', sleepTime: '23:30', calories: 2100 }
  });

  const toggleHabit = (habitId, dateString) => {
    setHabits(currentHabits =>
      currentHabits.map(habit => {
        if (habit.id === habitId) {
          const completedDates = new Set(habit.completedDates);
          if (completedDates.has(dateString)) {
            completedDates.delete(dateString);
          } else {
            completedDates.add(dateString);
          }
          return { ...habit, completedDates: Array.from(completedDates) };
        }
        return habit;
      })
    );
  };
  
  const addHabit = (name, groupId) => {
    if (!name || !groupId) return;
    const newHabit = {
      id: crypto.randomUUID(),
      groupId,
      name: name.toUpperCase(),
      completedDates: [],
    };
    setHabits(prevHabits => [...prevHabits, newHabit]);
  };

  const deleteHabit = (habitId) => {
    setHabits(prevHabits => prevHabits.filter(habit => habit.id !== habitId));
  };
  
  const addGroup = (name) => {
    if (!name) return;
    const newGroup = {
      id: crypto.randomUUID(),
      name: name.toUpperCase(),
      color: BRUTALIST_PALETTE[groups.length % BRUTALIST_PALETTE.length],
    };
    setGroups(prevGroups => [...prevGroups, newGroup]);
  };
  
  // Funkcja do aktualizacji pojedynczej statystyki
  const updateDailyStat = (dateString, metric, value) => {
    setDailyStats(prevStats => ({
      ...prevStats,
      [dateString]: {
        ...prevStats[dateString],
        [metric]: value
      }
    }));
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        groups={groups}
        onAddGroup={addGroup}
        onAddHabit={addHabit}
      />
      <main className="flex-1 p-4 md:p-8">
        {/* Warunkowe renderowanie widoku */}
        {view === 'grid' && (
          <HabitGrid 
            groups={groups}
            habits={habits}
            onToggleHabit={toggleHabit}
            onDeleteHabit={deleteHabit}
            setView={setView} // Przekazujemy funkcję do zmiany widoku
          />
        )}
        {view === 'stats' && (
          <StatsView
            dailyStats={dailyStats}
            onUpdateStat={updateDailyStat}
            setView={setView} // Przekazujemy funkcję do zmiany widoku
          />
        )}
      </main>
    </div>
  );
}

export default App;