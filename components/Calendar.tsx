
import React, { useState, useMemo } from 'react';
import { Note } from '../types';

interface CalendarProps {
  notes: Note[];
  selectedDate: Date | null;
  onDateSelect: (date: Date | null) => void;
  onNoteSelect: (note: Note) => void;
}

const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
    </svg>
);
  
const ChevronRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
    </svg>
);


const Calendar: React.FC<CalendarProps> = ({ notes, selectedDate, onDateSelect, onNoteSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const noteDates = useMemo(() => {
    return new Set(notes.map(note => new Date(note.createdAt).toDateString()));
  }, [notes]);

  const notesForSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    return notes.filter(note => new Date(note.createdAt).toDateString() === selectedDate.toDateString());
  }, [notes, selectedDate]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center mb-4">
        <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-slate-700 transition-colors">
            <ChevronLeftIcon className="w-5 h-5"/>
        </button>
        <h2 className="font-bold text-lg capitalize">
          {currentDate.toLocaleString('vi-VN', { month: 'long', year: 'numeric' })}
        </h2>
        <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-slate-700 transition-colors">
            <ChevronRightIcon className="w-5 h-5"/>
        </button>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    return (
      <div className="grid grid-cols-7 gap-1 text-center text-xs text-slate-400 font-semibold mb-2">
        {days.map(day => (
          <div key={day}>{day}</div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(monthStart);
    startDate.setDate(startDate.getDate() - monthStart.getDay());
    const endDate = new Date(monthEnd);
    endDate.setDate(endDate.getDate() + (6 - monthEnd.getDay()));

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = new Date(day);
        const isCurrentMonth = cloneDay.getMonth() === currentDate.getMonth();
        const isToday = cloneDay.toDateString() === new Date().toDateString();
        const isSelected = selectedDate?.toDateString() === cloneDay.toDateString();
        const hasNote = noteDates.has(cloneDay.toDateString());
        
        days.push(
          <div
            key={day.toString()}
            className={`flex items-center justify-center h-10 w-10 rounded-full text-sm cursor-pointer transition-colors relative ${
              !isCurrentMonth ? 'text-slate-600' : 'text-slate-200'
            } ${isToday ? 'bg-indigo-600/50 text-white' : ''} ${
              isSelected ? 'bg-indigo-500 text-white font-bold' : 'hover:bg-slate-700'
            }`}
            onClick={() => onDateSelect(cloneDay)}
          >
            {cloneDay.getDate()}
            {hasNote && <div className="absolute bottom-1.5 h-1.5 w-1.5 bg-green-400 rounded-full"></div>}
          </div>
        );
        day.setDate(day.getDate() + 1);
      }
      rows.push(
        <div className="grid grid-cols-7 gap-1 place-items-center" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div>{rows}</div>;
  };
  
  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-lg">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      {selectedDate && (
         <div className="mt-4 text-center">
            <button
                onClick={() => onDateSelect(null)}
                className="w-full px-4 py-2 text-sm font-semibold text-white bg-slate-600 hover:bg-slate-500 rounded-md transition-colors"
            >
                Hiển thị tất cả
            </button>
         </div>
      )}
      {notesForSelectedDate.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-700">
            <h3 className="text-sm font-semibold text-slate-300 mb-2">
                Ghi chú ngày {selectedDate?.toLocaleDateString('vi-VN')}
            </h3>
            <ul className="space-y-1 max-h-28 overflow-y-auto">
                {notesForSelectedDate.map(note => (
                    <li key={note.id}>
                        <button 
                            onClick={() => onNoteSelect(note)}
                            className="w-full text-left text-sm p-2 rounded-md hover:bg-slate-700 transition-colors text-slate-200 truncate"
                            title={note.title}
                        >
                            {note.title}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
      )}
    </div>
  );
};

export default Calendar;
