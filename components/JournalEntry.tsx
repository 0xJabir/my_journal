import React from 'react';
import { JournalEntryType } from '../types';

interface JournalEntryProps {
  entry: JournalEntryType;
  onTagClick?: (tag: string) => void;
  onEdit: (entry: JournalEntryType) => void;
  onDelete: (id: string) => void;
}

const JournalEntry: React.FC<JournalEntryProps> = ({ entry, onTagClick, onEdit, onDelete }) => {
  return (
    <article className="journal-note animate-in fade-in slide-in-from-bottom-4 duration-700 group relative">
      <header className="mb-8 pr-12">
        <div className="flex justify-between items-center mb-2">
            <div className="text-xs uppercase tracking-widest text-sepia-500 font-bold">
            {entry.date} • {entry.time}
            </div>
            {entry.isFavorite && (
                <span className="material-symbols-outlined text-sepia-600 text-[16px]" title="Favorite">favorite</span>
            )}
        </div>
        <h2 className="text-3xl font-bold text-sepia-800 leading-tight">
          {entry.title}
        </h2>
      </header>
      
      {/* Actions */}
      <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
         <button 
           onClick={() => onEdit(entry)}
           className="p-2 text-sepia-400 hover:text-sepia-800 hover:bg-sepia-200 rounded transition-colors"
           title="Edit Entry"
         >
            <span className="material-symbols-outlined text-[20px]">edit</span>
         </button>
         <button 
           onClick={() => onDelete(entry.id)}
           className="p-2 text-sepia-400 hover:text-red-600 hover:bg-sepia-200 rounded transition-colors"
           title="Delete Entry"
         >
            <span className="material-symbols-outlined text-[20px]">delete</span>
         </button>
      </div>

      <div 
        className="space-y-6 text-lg leading-relaxed text-sepia-700 prose-content"
        dangerouslySetInnerHTML={{ __html: entry.content }}
      />

      <footer className="mt-8 flex gap-3 flex-wrap">
        {entry.tags.map((tag) => (
          <button 
            key={tag} 
            onClick={() => onTagClick?.(tag)}
            className="text-xs px-2 py-1 bg-sepia-200 rounded text-sepia-700 hover:bg-sepia-300 transition-colors cursor-pointer border border-transparent hover:border-sepia-400"
          >
            #{tag}
          </button>
        ))}
      </footer>
    </article>
  );
};

export default JournalEntry;