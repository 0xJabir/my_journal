import React from 'react';
import { ThemeOption, FontOption } from '../types';

interface SettingsProps {
  currentTheme: ThemeOption;
  currentFont: FontOption;
  onThemeChange: (theme: ThemeOption) => void;
  onFontChange: (font: FontOption) => void;
}

const Settings: React.FC<SettingsProps> = ({ currentTheme, currentFont, onThemeChange, onFontChange }) => {
  return (
    <div className="flex-1 overflow-y-auto w-full h-full pb-20 animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-3xl mx-auto px-8 py-20">
        <h2 className="text-3xl font-bold text-sepia-800 mb-12 border-b-2 border-sepia-800 pb-4">
          Preferences
        </h2>

        <section className="mb-16">
          <div className="flex items-center gap-4 mb-6">
            <span className="material-symbols-outlined text-sepia-600">palette</span>
            <h3 className="text-xl font-bold text-sepia-700">Theme</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <button 
              onClick={() => onThemeChange('theme-sepia')}
              className={`p-4 rounded-lg border-2 text-left transition-all ${currentTheme === 'theme-sepia' ? 'border-sepia-600 ring-2 ring-sepia-300 ring-offset-2' : 'border-transparent hover:border-sepia-300'}`}
              style={{ backgroundColor: '#f7f2e9', color: '#5d4737' }}
            >
              <div className="font-bold mb-2">Sepia</div>
              <div className="text-xs opacity-80">Nostalgic & Warm</div>
            </button>

            <button 
              onClick={() => onThemeChange('theme-midnight')}
              className={`p-4 rounded-lg border-2 text-left transition-all ${currentTheme === 'theme-midnight' ? 'border-sepia-600 ring-2 ring-sepia-300 ring-offset-2' : 'border-transparent hover:border-sepia-300'}`}
              style={{ backgroundColor: '#1e293b', color: '#f8fafc' }}
            >
              <div className="font-bold mb-2">Midnight</div>
              <div className="text-xs opacity-80">Dark & Focused</div>
            </button>

            <button 
              onClick={() => onThemeChange('theme-ivory')}
              className={`p-4 rounded-lg border-2 text-left transition-all ${currentTheme === 'theme-ivory' ? 'border-sepia-600 ring-2 ring-sepia-300 ring-offset-2' : 'border-transparent hover:border-sepia-300'}`}
              style={{ backgroundColor: '#ffffff', color: '#111827' }}
            >
              <div className="font-bold mb-2">Ivory</div>
              <div className="text-xs opacity-80">Clean & Minimal</div>
            </button>

            <button 
              onClick={() => onThemeChange('theme-forest')}
              className={`p-4 rounded-lg border-2 text-left transition-all ${currentTheme === 'theme-forest' ? 'border-sepia-600 ring-2 ring-sepia-300 ring-offset-2' : 'border-transparent hover:border-sepia-300'}`}
              style={{ backgroundColor: '#f6fcf8', color: '#1b4332' }}
            >
              <div className="font-bold mb-2">Forest</div>
              <div className="text-xs opacity-80">Calm & Natural</div>
            </button>

            <button 
              onClick={() => onThemeChange('theme-rose')}
              className={`p-4 rounded-lg border-2 text-left transition-all ${currentTheme === 'theme-rose' ? 'border-sepia-600 ring-2 ring-sepia-300 ring-offset-2' : 'border-transparent hover:border-sepia-300'}`}
              style={{ backgroundColor: '#fff5f7', color: '#9f1239' }}
            >
              <div className="font-bold mb-2">Rose</div>
              <div className="text-xs opacity-80">Soft & Vintage</div>
            </button>

            <button 
              onClick={() => onThemeChange('theme-ocean')}
              className={`p-4 rounded-lg border-2 text-left transition-all ${currentTheme === 'theme-ocean' ? 'border-sepia-600 ring-2 ring-sepia-300 ring-offset-2' : 'border-transparent hover:border-sepia-300'}`}
              style={{ backgroundColor: '#f0f9ff', color: '#0c4a6e' }}
            >
              <div className="font-bold mb-2">Ocean</div>
              <div className="text-xs opacity-80">Deep & Blue</div>
            </button>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="material-symbols-outlined text-sepia-600">text_fields</span>
            <h3 className="text-xl font-bold text-sepia-700">Typography</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => onFontChange('font-typewriter')}
              className={`p-6 rounded-lg border border-sepia-200 flex items-center justify-between hover:bg-sepia-200 transition-colors font-typewriter ${currentFont === 'font-typewriter' ? 'bg-sepia-200 border-sepia-400' : 'bg-sepia-50'}`}
            >
              <div className="text-lg">Courier Prime</div>
              {currentFont === 'font-typewriter' && <span className="material-symbols-outlined text-sepia-700">check</span>}
            </button>

            <button 
              onClick={() => onFontChange('font-serif')}
              className={`p-6 rounded-lg border border-sepia-200 flex items-center justify-between hover:bg-sepia-200 transition-colors font-serif ${currentFont === 'font-serif' ? 'bg-sepia-200 border-sepia-400' : 'bg-sepia-50'}`}
            >
              <div className="text-lg">Lora Serif</div>
              {currentFont === 'font-serif' && <span className="material-symbols-outlined text-sepia-700">check</span>}
            </button>

            <button 
              onClick={() => onFontChange('font-playfair')}
              className={`p-6 rounded-lg border border-sepia-200 flex items-center justify-between hover:bg-sepia-200 transition-colors font-playfair ${currentFont === 'font-playfair' ? 'bg-sepia-200 border-sepia-400' : 'bg-sepia-50'}`}
            >
              <div className="text-lg">Playfair Display</div>
              {currentFont === 'font-playfair' && <span className="material-symbols-outlined text-sepia-700">check</span>}
            </button>

            <button 
              onClick={() => onFontChange('font-merriweather')}
              className={`p-6 rounded-lg border border-sepia-200 flex items-center justify-between hover:bg-sepia-200 transition-colors font-merriweather ${currentFont === 'font-merriweather' ? 'bg-sepia-200 border-sepia-400' : 'bg-sepia-50'}`}
            >
              <div className="text-lg">Merriweather</div>
              {currentFont === 'font-merriweather' && <span className="material-symbols-outlined text-sepia-700">check</span>}
            </button>

            <button 
              onClick={() => onFontChange('font-sans')}
              className={`p-6 rounded-lg border border-sepia-200 flex items-center justify-between hover:bg-sepia-200 transition-colors font-sans ${currentFont === 'font-sans' ? 'bg-sepia-200 border-sepia-400' : 'bg-sepia-50'}`}
            >
              <div className="text-lg">Inter Sans</div>
              {currentFont === 'font-sans' && <span className="material-symbols-outlined text-sepia-700">check</span>}
            </button>

             <button 
              onClick={() => onFontChange('font-roboto')}
              className={`p-6 rounded-lg border border-sepia-200 flex items-center justify-between hover:bg-sepia-200 transition-colors font-roboto ${currentFont === 'font-roboto' ? 'bg-sepia-200 border-sepia-400' : 'bg-sepia-50'}`}
            >
              <div className="text-lg">Roboto Mono</div>
              {currentFont === 'font-roboto' && <span className="material-symbols-outlined text-sepia-700">check</span>}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;