import React from 'react';
import JournalEntry from './JournalEntry';
import { JournalEntryType } from '../types';

interface JournalFeedProps {
  entries: JournalEntryType[];
  title?: string;
  onTagClick: (tag: string) => void;
  onEdit: (entry: JournalEntryType) => void;
  onDelete: (id: string) => void;
}

const JournalFeed: React.FC<JournalFeedProps> = ({ entries, title, onTagClick, onEdit, onDelete }) => {
  return (
    <div className="flex-1 overflow-y-auto scroll-smooth w-full h-full pb-20">
      <div className="max-w-2xl mx-auto px-8 py-20">
        
        {title && (
            <div className="mb-12 border-b-2 border-sepia-800 pb-4">
                <h2 className="text-xl font-bold uppercase tracking-widest text-sepia-800">{title}</h2>
            </div>
        )}

        {entries.length === 0 ? (
            <div className="text-center py-20 opacity-50">
                <span className="material-symbols-outlined text-6xl mb-4 text-sepia-400">auto_stories</span>
                <p className="text-xl font-serif text-sepia-600">Your pages are waiting.</p>
            </div>
        ) : (
            entries.map((entry) => (
            <JournalEntry 
                key={entry.id} 
                entry={entry} 
                onTagClick={onTagClick} 
                onEdit={onEdit}
                onDelete={onDelete}
            />
            ))
        )}

        {entries.length > 0 && (
            <div className="flex flex-col items-center justify-center pt-10 pb-32 opacity-30 select-none">
            <span className="material-symbols-outlined text-4xl mb-2">history_edu</span>
            <p className="text-sm tracking-widest uppercase">End of reflections</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default JournalFeed;