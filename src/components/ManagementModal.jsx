import React, { useState, useEffect } from 'react';

const ManagementModal = ({ isOpen, onClose, groups, onAddGroup, onAddHabit }) => {
  const [newGroupName, setNewGroupName] = useState('');
  const [newHabitName, setNewHabitName] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState('');

  // ZAKTUALIZOWANA LOGIKA useEffect
  useEffect(() => {
    // Sprawdzamy, czy aktualnie wybrana grupa nadal istnieje na liście
    const currentSelectionExists = groups.some(group => group.id === selectedGroupId);

    // Jeśli wybrana grupa nie istnieje (np. została usunięta) 
    // LUB żadna grupa nie jest wybrana, a lista nie jest pusta...
    if ((!currentSelectionExists || !selectedGroupId) && groups.length > 0) {
      // ...ustaw pierwszą grupę z listy jako domyślną.
      setSelectedGroupId(groups[0].id);
    }
  }, [groups, selectedGroupId]); // Uruchom ten efekt za każdym razem, gdy zmieni się lista grup

  const handleGroupSubmit = (e) => {
    e.preventDefault();
    onAddGroup(newGroupName);
    setNewGroupName('');
  };

  const handleHabitSubmit = (e) => {
    e.preventDefault();
    onAddHabit(newHabitName, selectedGroupId);
    setNewHabitName('');
  };

  if (!isOpen) {
    return null;
  }

  const inputStyle = "w-full p-2 border-2 border-black focus:outline-none focus:bg-yellow-300";
  const buttonStyle = "w-full p-2 bg-black text-white font-bold border-2 border-black";

  return (
    // Tło modala (overlay)
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      {/* Okno modala */}
      <div 
        className="w-full max-w-sm bg-white p-6 border-4 border-black"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-black">ZARZĄDZANIE</h2>
          <button onClick={onClose} className="text-2xl font-black text-red-600 hover:bg-yellow-300 px-2">X</button>
        </div>
        
        <form onSubmit={handleGroupSubmit} className="mb-6">
          <label className="font-bold mb-1 block">NOWA GRUPA</label>
          <div className="flex gap-2">
            <input type="text" value={newGroupName} onChange={(e) => setNewGroupName(e.target.value)} className={inputStyle} />
            <button type="submit" className={buttonStyle}>+</button>
          </div>
        </form>

        <form onSubmit={handleHabitSubmit}>
          <label className="font-bold mb-1 block">NOWY NAWYK</label>
          <div className="flex flex-col gap-2">
            <input type="text" value={newHabitName} onChange={(e) => setNewHabitName(e.target.value)} className={inputStyle} />
            <select 
              value={selectedGroupId} 
              onChange={(e) => setSelectedGroupId(e.target.value)}
              className={`${inputStyle} appearance-none`}
              required
            >
              {groups.length === 0 ? (
                <option value="" disabled>DODAJ GRUPĘ</option>
              ) : (
                groups.map(group => <option key={group.id} value={group.id}>{group.name}</option>)
              )}
            </select>
            <button type="submit" className={buttonStyle}>DODAJ</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ManagementModal;