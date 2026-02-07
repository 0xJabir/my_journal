import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import JournalFeed from './components/JournalFeed';
import FloatingToolbar from './components/FloatingToolbar';
import Editor from './components/Editor';
import Settings from './components/Settings';
import { MOCK_ENTRIES } from './constants';
import { JournalEntryType, ViewMode, ThemeOption, FontOption } from './types';

const STORAGE_KEY = 'sepia_journal_entries_v1';
const PREFS_KEY = 'sepia_journal_prefs_v1';

const App: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntryType[]>([]);
  const [view, setView] = useState<ViewMode>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEditorAction, setActiveEditorAction] = useState<string | null>(null);
  
  // Filtering states
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Editing state
  const [editingEntry, setEditingEntry] = useState<JournalEntryType | null>(null);

  // Preferences
  const [theme, setTheme] = useState<ThemeOption>('theme-sepia');
  const [font, setFont] = useState<FontOption>('font-typewriter');

  // Load data & prefs
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedPrefs = localStorage.getItem(PREFS_KEY);

    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        setEntries(MOCK_ENTRIES);
      }
    } else {
      setEntries(MOCK_ENTRIES);
    }

    if (savedPrefs) {
      try {
        const prefs = JSON.parse(savedPrefs);
        if (prefs.theme) setTheme(prefs.theme);
        if (prefs.font) setFont(prefs.font);
      } catch (e) {}
    }
  }, []);

  // Save data
  useEffect(() => {
     localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  // Save prefs & Apply classes
  useEffect(() => {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ theme, font }));
    document.body.className = `h-screen overflow-hidden selection:bg-sepia-300 selection:text-sepia-900 ${theme} ${font}`;
  }, [theme, font]);

  // Derived state for feed
  const filteredEntries = useMemo(() => {
    let filtered = [...entries];

    if (view === 'archive') {
       filtered = filtered.filter(e => e.isArchived);
    } else {
       filtered = filtered.filter(e => !e.isArchived);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(e => 
        e.title.toLowerCase().includes(q) || 
        e.content.toLowerCase().includes(q) ||
        e.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (tagFilter) {
      filtered = filtered.filter(e => e.tags.includes(tagFilter));
    }

    if (showFavoritesOnly) {
      filtered = filtered.filter(e => e.isFavorite);
    }

    // Sort by timestamp desc
    return filtered.sort((a, b) => b.timestamp - a.timestamp);
  }, [entries, view, searchQuery, tagFilter, showFavoritesOnly]);

  const handleSaveEntry = (title: string, content: string, tags: string[]) => {
    if (editingEntry) {
      // Update existing
      setEntries(entries.map(e => e.id === editingEntry.id ? {
        ...e,
        title: title || 'Untitled',
        content,
        tags
      } : e));
      setEditingEntry(null);
    } else {
      // Create new
      const now = new Date();
      const newEntry: JournalEntryType = {
        id: crypto.randomUUID(),
        title: title || 'Untitled',
        content,
        tags,
        date: now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        timestamp: now.getTime(),
        isArchived: false,
        isFavorite: false
      };
      setEntries([newEntry, ...entries]);
    }

    setView('feed');
    setTagFilter(null);
    setShowFavoritesOnly(false);
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm('Are you sure you want to delete this memory?')) {
        setEntries(entries.filter(e => e.id !== id));
    }
  };

  const handleEditEntry = (entry: JournalEntryType) => {
    setEditingEntry(entry);
    setView('editor');
  };

  const handleToolbarAction = (action: string) => {
    if (view === 'editor') {
      setActiveEditorAction(action);
    } else {
      // Feed Actions
      switch (action) {
        case 'new':
          setEditingEntry(null);
          setView('editor');
          break;
        case 'search':
           setTagFilter(null);
           setShowFavoritesOnly(false);
           break;
        case 'archive_mode':
           setView('archive');
           break;
      }
    }
  };

  const getFeedTitle = () => {
      if (view === 'archive') return 'Archives';
      if (showFavoritesOnly) return 'Reflections & Favorites';
      if (tagFilter) return `#${tagFilter}`;
      if (searchQuery) return `Search: "${searchQuery}"`;
      return undefined;
  };

  return (
    <div className="flex w-full h-full relative">
      <Sidebar 
        currentView={view}
        onNavigate={(v) => {
            if (v === 'editor') setEditingEntry(null);
            setView(v);
            setTagFilter(null);
            setShowFavoritesOnly(false);
        }}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
        onFilterFavorites={() => {
            setView('feed');
            setShowFavoritesOnly(!showFavoritesOnly);
        }}
      />
      
      <main className="flex-1 h-full overflow-hidden relative flex flex-col bg-sepia-50 transition-colors duration-500">
        {view === 'editor' ? (
          <Editor 
            onSave={handleSaveEntry}
            onCancel={() => {
                setEditingEntry(null);
                setView('feed');
            }}
            initialTitle={editingEntry?.title}
            initialContent={editingEntry?.content}
            initialTags={editingEntry?.tags}
            externalAction={activeEditorAction}
            clearExternalAction={() => setActiveEditorAction(null)}
          />
        ) : view === 'settings' ? (
            <Settings 
                currentTheme={theme}
                currentFont={font}
                onThemeChange={setTheme}
                onFontChange={setFont}
            />
        ) : (
          <JournalFeed 
            entries={filteredEntries} 
            title={getFeedTitle()}
            onTagClick={(tag) => {
                setTagFilter(tag);
                setView('feed');
            }}
            onDelete={handleDeleteEntry}
            onEdit={handleEditEntry}
          />
        )}
        
        {view !== 'settings' && (
            <FloatingToolbar 
                isEditor={view === 'editor'} 
                onAction={handleToolbarAction}
            />
        )}
      </main>
    </div>
  );
};

export default App;