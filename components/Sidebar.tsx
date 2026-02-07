import React, { useState } from 'react';
import { USER } from '../constants';
import { IconName, ViewMode } from '../types';

interface NavItemProps {
  icon: IconName;
  label: string;
  onClick: () => void;
  active?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, onClick, active }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-4 w-full p-2 rounded transition-colors group/item ${active ? 'bg-sepia-200' : 'hover:bg-sepia-200'}`}
  >
    <span className={`material-symbols-outlined shrink-0 select-none ${active ? 'text-sepia-900' : 'text-sepia-700'}`}>{icon}</span>
    <span className={`opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-sm font-bold duration-300 delay-75 ${active ? 'text-sepia-900' : 'text-sepia-800'}`}>
      {label}
    </span>
  </button>
);

interface SidebarProps {
  onNavigate: (view: ViewMode) => void;
  currentView: ViewMode;
  onSearch: (query: string) => void;
  searchQuery: string;
  onFilterFavorites: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, currentView, onSearch, searchQuery, onFilterFavorites }) => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  return (
    <aside className="w-16 hover:w-64 transition-all duration-300 ease-in-out group flex-shrink-0 flex flex-col border-r border-sepia-300 bg-sepia-50 h-full overflow-hidden z-20 shadow-lg shadow-sepia-900/5">
      <div className="p-4 flex flex-col h-full w-64">
        
        {/* Header / Logo */}
        <div className="flex items-center gap-4 mb-8 pl-1 pt-2 h-10">
          <div 
             className="size-8 rounded bg-sepia-700 flex items-center justify-center text-sepia-50 shrink-0 shadow-sm cursor-pointer"
             onClick={() => onNavigate('feed')}
          >
            <span className="material-symbols-outlined text-[20px] select-none">auto_stories</span>
          </div>
          <h1 
            className="font-bold text-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap duration-300 cursor-pointer"
            onClick={() => onNavigate('feed')}
          >
            My Journal
          </h1>
        </div>

        {/* Search Input (Conditional) */}
        <div className={`mb-4 px-1 overflow-hidden transition-all duration-300 ${isSearchVisible ? 'max-h-12 opacity-100' : 'max-h-0 opacity-0'}`}>
             <input 
                type="text" 
                placeholder="Search..." 
                className="w-full bg-sepia-100 border border-sepia-300 rounded px-3 py-1 text-sm focus:outline-none focus:border-sepia-500 text-sepia-900 placeholder:text-sepia-400"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
             />
        </div>

        {/* Navigation */}
        <nav className="space-y-2 flex-1">
          <NavItem 
            icon="edit_square" 
            label="New Entry" 
            onClick={() => onNavigate('editor')}
            active={currentView === 'editor'} 
          />
          <NavItem 
            icon="search" 
            label="Search Files" 
            onClick={() => {
                setIsSearchVisible(!isSearchVisible);
                if (!isSearchVisible) {
                    setTimeout(() => document.querySelector<HTMLInputElement>('input[type="text"]')?.focus(), 300);
                }
            }}
            active={isSearchVisible}
          />
          <NavItem 
            icon="calendar_today" 
            label="Archives" 
            onClick={() => onNavigate('archive')}
            active={currentView === 'archive'}
          />
          <NavItem 
            icon="favorite" 
            label="Reflections" 
            onClick={onFilterFavorites}
            active={false} 
          />
        </nav>
        
        {/* Settings */}
        <div className="mt-auto border-t border-sepia-200 pt-2 pb-2">
           <NavItem 
            icon="settings" 
            label="Settings" 
            onClick={() => onNavigate('settings')}
            active={currentView === 'settings'}
          />
        </div>

        {/* User Profile */}
        <div className="pt-4 border-t border-sepia-200">
          <div className="flex items-center gap-4 pl-1">
            <div 
              className="size-8 rounded-full bg-sepia-300 bg-cover bg-center shrink-0 border border-sepia-400" 
              style={{ backgroundImage: `url('${USER.avatarUrl}')`, filter: 'sepia(0.5)' }}
            />
            <div className="opacity-0 group-hover:opacity-100 transition-opacity overflow-hidden duration-300">
              <p className="text-xs font-bold whitespace-nowrap text-sepia-800">{USER.name}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;