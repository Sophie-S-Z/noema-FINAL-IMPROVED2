import React from 'react';
import { Trash2, Tag } from 'lucide-react';

const NotesList = ({ notes, onDeleteNote }) => {
  if (notes.length === 0) {
    return (
      <div className="card max-w-4xl mx-auto text-center py-12 animate-fade-in">
        <p className="text-stone-400 font-light text-lg">
          No notes yet. Start by adding your thoughts above.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-3 animate-fade-in">
      {notes.map((note, index) => (
        <div
          key={note.id}
          className="card hover:shadow-lg transition-all duration-300 group border-l-4 border-sage-500 hover:border-sage-700 hover:-translate-y-1"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="text-stone-700 leading-relaxed font-light">
                {note.text}
              </p>
              {note.theme && (
                <div className="mt-3 flex items-center gap-2">
                  <Tag size={14} className="text-sage-600" />
                  <span className="text-sm font-medium text-sage-700 bg-sage-50 px-3 py-1 rounded-full border border-sage-200 hover:bg-sage-100 transition-colors duration-200">
                    {note.theme}
                  </span>
                </div>
              )}
            </div>
            <button
              onClick={() => onDeleteNote(note.id)}
              className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-2 hover:bg-red-50 rounded-lg text-stone-400 hover:text-red-600 hover:scale-110 active:scale-95"
              aria-label="Delete note"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotesList;
