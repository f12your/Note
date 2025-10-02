
import React from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onEdit: () => void;
  onDelete: () => void;
  onSummarize: () => void;
}

const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-7.19c0-.496.342-.912.82-1.062a7.48 7.48 0 0 0-2.56-.443Z" clipRule="evenodd" />
        <path d="M3.085 13.5a.75.75 0 0 0-.75.75v3.19c0 .497.342.913.82 1.062a7.48 7.48 0 0 1 2.56.443 6.75 6.75 0 0 0 6.685-7.157.75.75 0 0 0-.75-.75H3.085Z" />
    </svg>
);
const PencilIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-12.15 12.15a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32L19.513 8.2Z" />
    </svg>
);
const TrashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.006a.75.75 0 0 1-.749.749H6.885a.75.75 0 0 1-.749-.749L5.13 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
    </svg>
);


const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete, onSummarize }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  return (
    <div className={`text-slate-900 rounded-lg shadow-lg p-5 flex flex-col h-64 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${note.color}`}>
      <div className="flex-grow overflow-hidden">
        <h3 className="font-bold text-lg truncate mb-2">{note.title}</h3>
        <p className="text-sm text-slate-800 break-words whitespace-pre-wrap overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 4, WebkitBoxOrient: 'vertical' }}>
          {note.content}
        </p>
      </div>
      <div className="mt-4 pt-4 border-t border-slate-900/20 flex justify-between items-center">
        <p className="text-xs text-slate-700 font-medium">{formatDate(note.createdAt)}</p>
        <div className="flex space-x-2">
          <button onClick={onSummarize} title="Tóm tắt AI" className="p-2 rounded-full hover:bg-black/10 transition-colors">
            <SparklesIcon className="w-5 h-5 text-indigo-700" />
          </button>
          <button onClick={onEdit} title="Sửa" className="p-2 rounded-full hover:bg-black/10 transition-colors">
            <PencilIcon className="w-5 h-5 text-slate-800" />
          </button>
          <button onClick={onDelete} title="Xóa" className="p-2 rounded-full hover:bg-black/10 transition-colors">
            <TrashIcon className="w-5 h-5 text-red-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
