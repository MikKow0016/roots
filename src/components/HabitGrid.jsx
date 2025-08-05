import React from 'react';

const calculateStreak = (dateString, completedDatesSet) => {
  if (!completedDatesSet.has(dateString)) return 0;
  let streakLength = 0;
  let currentDate = new Date(dateString);
  while (true) {
    const currentCheckString = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`;
    if (completedDatesSet.has(currentCheckString)) {
      streakLength++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }
  return streakLength;
};

const HabitGrid = ({ groups, habits, onToggleHabit, onDeleteHabit, setView }) => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNumber = i + 1;
    const date = new Date(year, month, dayNumber);
    const dayOfWeek = date.toLocaleDateString('pl-PL', { weekday: 'short' });
    return { dayNumber, dayOfWeek, dateString: `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNumber).padStart(2, '0')}` };
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-black">HABIT TRACKER</h1>
        {/* Nawigacja do przełączania widoków */}
        <div className="flex gap-2">
          <button onClick={() => setView('grid')} className="p-2 bg-yellow-300 font-bold border-2 border-black">NAWYKI</button>
          <button onClick={() => setView('stats')} className="p-2 bg-gray-200 font-bold border-2 border-black">STATYSTYKI</button>
        </div>
      </div>
      
      <div className="space-y-6">
        {groups.map(group => {
          const habitsInGroup = habits.filter(h => h.groupId === group.id);
          if (habitsInGroup.length === 0) return null;

          return (
            <div key={group.id} className={`border-4 border-black p-4 ${group.color}`}>
              <h2 className="text-xl font-black mb-2">{group.name}</h2>
              <div className="overflow-x-auto">
                <div className="grid gap-0" style={{ gridTemplateColumns: `150px repeat(${monthDays.length}, minmax(40px, 1fr))` }}>
                  
                  <div className="font-bold text-sm p-1 border-b-2 border-black">NAWYK</div>
                  {monthDays.map(day => (
                    <div key={day.dateString} className="text-center p-1 border-b-2 border-l-2 border-black">
                      <span className="text-xs">{day.dayOfWeek.toUpperCase()}</span>
                      <div className="font-bold">{day.dayNumber}</div>
                    </div>
                  ))}

                  {habitsInGroup.map(habit => {
                    const completedSet = new Set(habit.completedDates);
                    return (
                      <React.Fragment key={habit.id}>
                        <div className="font-bold text-sm flex items-center justify-between p-2 border-t-2 border-black">
                          <span>{habit.name}</span>
                          <button onClick={() => onDeleteHabit(habit.id)} className="text-red-600 font-black hover:bg-yellow-300 px-1" title="Usuń">X</button>
                        </div>
                        
                        {monthDays.map(day => {
                          const streak = calculateStreak(day.dateString, completedSet);
                          let cellStyle = 'bg-white hover:bg-gray-200';
                          if (streak > 0) {
                            if (streak >= 7) cellStyle = 'bg-red-500 hover:bg-red-600';
                            else if (streak >= 3) cellStyle = 'bg-orange-400 hover:bg-orange-500';
                            else cellStyle = 'bg-yellow-300 hover:bg-yellow-400';
                          }
                          return (
                            <div 
                              onClick={() => onToggleHabit(habit.id, day.dateString)}
                              className={`w-full h-12 ${cellStyle} border-t-2 border-l-2 border-black cursor-pointer flex items-center justify-center`}
                            >
                              {streak > 0 && <span className="font-black text-sm">{streak}</span>}
                            </div>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default HabitGrid;