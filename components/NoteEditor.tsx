import React, { useState, useEffect } from 'react';
import { Note } from '../types';

interface NoteEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: Omit<Note, 'id'>) => void;
  note: Note | null;
}

const noteColors = [
  'bg-yellow-300', 'bg-blue-300', 'bg-green-300', 'bg-red-300', 'bg-purple-300', 'bg-pink-300'
];

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
    </svg>
);


const NoteEditor: React.FC<NoteEditorProps> = ({ isOpen, onClose, onSave, note }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState(noteColors[0]);
  const [noteDate, setNoteDate] = useState('');

  const formatDateForInput = (isoDate: string) => isoDate.split('T')[0];

  useEffect(() => {
    if (isOpen) {
      if (note) {
        setTitle(note.title);
        setContent(note.content);
        setColor(note.color);
        setNoteDate(formatDateForInput(note.createdAt));
      } else {
        setTitle('');
        setContent('');
        setColor(noteColors[0]);
        setNoteDate(formatDateForInput(new Date().toISOString()));
      }
    }
  }, [note, isOpen]);

  const handleSave = () => {
    if (title.trim()) {
      // Combine date input with current time to maintain timezone, but set to noon to be neutral
      const createdAt = new Date(`${noteDate}T12:00:00Z`).toISOString();
      onSave({ title, content, color, createdAt });
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center p-4">
      <div className="bg-slate-800 rounded-lg shadow-2xl p-6 w-full max-w-2xl transform transition-all duration-300 scale-95 animate-fade-in-up">
        <h2 className="text-2xl font-bold mb-4">{note ? 'Sửa Ghi Chú' : 'Tạo Ghi Chú Mới'}</h2>
        <div className="space-y-4">
            <div>
                <label htmlFor="note-title" className="block text-sm font-medium text-slate-400 mb-1">Tiêu đề</label>
                <input
                    id="note-title"
                    type="text"
                    placeholder="Tiêu đề"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>
            <div>
                <label htmlFor="note-date" className="block text-sm font-medium text-slate-400 mb-1">Ngày</label>
                <input
                    id="note-date"
                    type="date"
                    value={noteDate}
                    onChange={(e) => setNoteDate(e.target.value)}
                    className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>
            <div>
                <label htmlFor="note-content" className="block text-sm font-medium text-slate-400 mb-1">Nội dung</label>
                <textarea
                    id="note-content"
                    placeholder="Nội dung..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={8}
                    className="w-full bg-slate-700 text-white p-3 rounded-md border border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                ></textarea>
            </div>
        </div>
        <div className="mt-4">
            <label className="block text-sm font-medium text-slate-400 mb-2">Màu sắc</label>
            <div className="flex items-center space-x-2">
                {noteColors.map((bgColor) => (
                    <button
                        key={bgColor}
                        type="button"
                        aria-label={`Select ${bgColor} color`}
                        onClick={() => setColor(bgColor)}
                        className={`w-8 h-8 rounded-full transition-transform transform flex items-center justify-center ${bgColor} ${color === bgColor ? 'scale-125 ring-2 ring-offset-2 ring-offset-slate-800 ring-white' : 'hover:scale-110'}`}
                    >
                        {color === bgColor && <CheckIcon className="w-5 h-5 text-slate-900 opacity-80" />}
                    </button>
                ))}
            </div>
        </div>
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-slate-600 hover:bg-slate-500 text-white font-semibold transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed"
            disabled={!title.trim() || !noteDate}
          >
            Lưu
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
            filter: invert(0.8);
        }
      `}</style>
    </div>
  );
};

export default NoteEditor;