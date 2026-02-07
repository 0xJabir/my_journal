import React from 'react';

export interface JournalEntryType {
  id: string;
  date: string;
  time: string;
  timestamp: number;
  title: string;
  content: string; // HTML string
  tags: string[];
  isArchived?: boolean;
  isFavorite?: boolean;
}

export interface UserProfile {
  name: string;
  avatarUrl: string;
}

export type IconName = 
  | 'auto_stories'
  | 'edit_square'
  | 'search'
  | 'calendar_today'
  | 'favorite'
  | 'draw'
  | 'edit_note'
  | 'landscape'
  | 'check_box_outline_blank'
  | 'check_box'
  | 'history_edu'
  | 'format_bold'
  | 'format_italic'
  | 'brush'
  | 'lightbulb'
  | 'inventory_2'
  | 'save'
  | 'close'
  | 'delete'
  | 'edit'
  | 'settings'
  | 'palette'
  | 'text_fields';

export type ViewMode = 'feed' | 'editor' | 'archive' | 'settings';

export type ThemeOption = 
  | 'theme-sepia' 
  | 'theme-midnight' 
  | 'theme-ivory'
  | 'theme-forest'
  | 'theme-rose'
  | 'theme-ocean';

export type FontOption = 
  | 'font-typewriter' 
  | 'font-serif' 
  | 'font-sans'
  | 'font-playfair'
  | 'font-merriweather'
  | 'font-roboto';