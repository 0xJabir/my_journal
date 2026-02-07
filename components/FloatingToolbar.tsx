import React from 'react';

interface FloatingToolbarProps {
  isEditor?: boolean;
  onAction: (action: string) => void;
}

const FloatingToolbar: React.FC<FloatingToolbarProps> = ({ isEditor = false, onAction }) => {
  return (
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 px-6 py-3 bg-sepia-800/95 text-sepia-100 backdrop-blur-sm rounded-lg shadow-xl shadow-sepia-900/20 flex items-center gap-6 border border-sepia-600/50 z-30 transition-all hover:scale-105 duration-200">
      {isEditor ? (
        <>
          <button 
            onClick={() => onAction('bold')}
            className="hover:text-sepia-300 transition-colors" title="Bold">
            <span className="material-symbols-outlined text-[22px]">format_bold</span>
          </button>
          <button 
            onClick={() => onAction('italic')}
            className="hover:text-sepia-300 transition-colors" title="Italic">
            <span className="material-symbols-outlined text-[22px]">format_italic</span>
          </button>
          
          <div className="w-px h-5 bg-sepia-600/50"></div>
          
          <button 
            onClick={() => onAction('sketch')}
            className="hover:text-sepia-300 transition-colors" title="Insert Icon">
            <span className="material-symbols-outlined text-[22px]">brush</span>
          </button>
          <button 
            onClick={() => onAction('blockquote')}
            className="hover:text-sepia-300 transition-colors" title="Insert Thought">
            <span className="material-symbols-outlined text-[22px]">lightbulb</span>
          </button>
          
          <div className="w-px h-5 bg-sepia-600/50"></div>
          
          <button 
            onClick={() => onAction('save')}
            className="hover:text-sepia-300 transition-colors text-emerald-200" title="Save Entry">
            <span className="material-symbols-outlined text-[22px]">save</span>
          </button>
          <button 
            onClick={() => onAction('cancel')}
            className="hover:text-sepia-300 transition-colors text-red-200" title="Cancel">
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </>
      ) : (
        <>
          <button 
             onClick={() => onAction('new')}
             className="hover:text-sepia-300 transition-colors" title="New Entry">
            <span className="material-symbols-outlined text-[22px]">edit_square</span>
          </button>
          
          <div className="w-px h-5 bg-sepia-600/50"></div>

          <button 
             onClick={() => onAction('search')}
             className="hover:text-sepia-300 transition-colors" title="Search">
            <span className="material-symbols-outlined text-[22px]">search</span>
          </button>
          
          <div className="w-px h-5 bg-sepia-600/50"></div>
          
          <button 
             onClick={() => onAction('archive_mode')}
             className="hover:text-sepia-300 transition-colors" title="View Archives">
            <span className="material-symbols-outlined text-[22px]">inventory_2</span>
          </button>
        </>
      )}
    </div>
  );
};

export default FloatingToolbar;