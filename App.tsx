
import React, { useState, useEffect, useCallback } from 'react';
import { Note } from './types';
import Header from './components/Header';
import NoteCard from './components/NoteCard';
import NoteEditor from './components/NoteEditor';
import ConfirmationModal from './components/ConfirmationModal';
import SummaryModal from './components/SummaryModal';
import Toast from './components/Toast';
import Calendar from './components/Calendar';
import { summarizeText } from './services/geminiService';

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z" clipRule="evenodd" />
  </svg>
);


const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem('notes-app');
      if (storedNotes) {
        setNotes(JSON.parse(storedNotes));
      }
    } catch (error) {
      console.error("Failed to load notes from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('notes-app', JSON.stringify(notes));
    } catch (error) {
      console.error("Failed to save notes to localStorage", error);
    }
  }, [notes]);

  const handleOpenEditor = useCallback((note: Note | null) => {
    setEditingNote(note);
    setIsEditorOpen(true);
  }, []);

  const handleCloseEditor = useCallback(() => {
    setIsEditorOpen(false);
    setEditingNote(null);
  }, []);

  const handleSaveNote = useCallback((noteToSave: Omit<Note, 'id'>) => {
    if (editingNote) {
      setNotes(notes.map(n => n.id === editingNote.id ? { ...editingNote, ...noteToSave } : n));
      setToastMessage('Ghi chú đã được cập nhật!');
    } else {
      const newNote: Note = {
        id: crypto.randomUUID(),
        ...noteToSave,
      };
      setNotes([newNote, ...notes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      setToastMessage('Ghi chú đã được tạo!');
    }
    handleCloseEditor();
  }, [notes, editingNote, handleCloseEditor]);
  
  const handleRequestDelete = useCallback((note: Note) => {
    setNoteToDelete(note);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (noteToDelete) {
      setNotes(notes.filter(n => n.id !== noteToDelete.id));
      setNoteToDelete(null);
      setToastMessage('Ghi chú đã được xóa!');
    }
  }, [notes, noteToDelete]);

  const handleSummarizeNote = useCallback(async (content: string) => {
    setIsLoadingSummary(true);
    setIsSummaryModalOpen(true);
    try {
      const summaryText = await summarizeText(content);
      setSummary(summaryText);
    } catch (error) {
      console.error("Error summarizing note:", error);
      setSummary("Không thể tạo tóm tắt. Vui lòng thử lại.");
    } finally {
      setIsLoadingSummary(false);
    }
  }, []);
  
  const filteredNotes = notes
    .filter(note =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(note => {
        if (!selectedDate) return true;
        return new Date(note.createdAt).toDateString() === selectedDate.toDateString();
    });

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Header onSearchChange={setSearchQuery} />
      <div className="container mx-auto p-4 md:p-8">
        <div className="flex flex-col md:flex-row gap-8">
            <aside className="w-full md:w-80 lg:w-96 flex-shrink-0">
                <Calendar 
                    notes={notes}
                    selectedDate={selectedDate}
                    onDateSelect={setSelectedDate}
                    onNoteSelect={handleOpenEditor}
                />
            </aside>
            <main className="flex-grow">
                <div className="text-center md:text-right mb-8">
                <button
                    onClick={() => handleOpenEditor(null)}
                    className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out"
                >
                    <PlusIcon className="w-6 h-6" />
                    <span>Tạo Ghi Chú Mới</span>
                </button>
                </div>

                {notes.length > 0 ? (
                filteredNotes.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                    {filteredNotes.map(note => (
                        <NoteCard
                        key={note.id}
                        note={note}
                        onEdit={() => handleOpenEditor(note)}
                        onDelete={() => handleRequestDelete(note)}
                        onSummarize={() => handleSummarizeNote(note.content)}
                        />
                    ))}
                    </div>
                ) : (
                    <div className="text-center text-slate-500 mt-20">
                    <h2 className="text-2xl font-semibold">Không tìm thấy ghi chú nào</h2>
                    <p className="mt-2">Thử một từ khóa tìm kiếm hoặc ngày khác.</p>
                    </div>
                )
                ) : (
                <div className="text-center text-slate-500 mt-20">
                    <h2 className="text-2xl font-semibold">Chưa có ghi chú nào</h2>
                    <p className="mt-2">Nhấn vào nút "Tạo Ghi Chú Mới" để bắt đầu.</p>
                </div>
                )}

            </main>
        </div>
      </div>

      <NoteEditor
        isOpen={isEditorOpen}
        onClose={handleCloseEditor}
        onSave={handleSaveNote}
        note={editingNote}
      />

      <ConfirmationModal
        isOpen={!!noteToDelete}
        onClose={() => setNoteToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa ghi chú này không? Hành động này không thể hoàn tác."
      />

      <SummaryModal
        isOpen={isSummaryModalOpen}
        onClose={() => setIsSummaryModalOpen(false)}
        summary={summary}
        isLoading={isLoadingSummary}
      />

      {toastMessage && (
        <Toast 
          message={toastMessage} 
          onClose={() => setToastMessage(null)} 
        />
      )}
    </div>
  );
};

export default App;
