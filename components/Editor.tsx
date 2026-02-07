import React, { useRef, useEffect, useState } from 'react';

interface EditorProps {
  onSave: (title: string, content: string, tags: string[]) => void;
  onCancel: () => void;
  initialTitle?: string;
  initialContent?: string;
  initialTags?: string[];
  externalAction?: string | null;
  clearExternalAction?: () => void;
}

const Editor: React.FC<EditorProps> = ({ 
  onSave, 
  onCancel, 
  initialTitle = '', 
  initialContent = '', 
  initialTags = [],
  externalAction,
  clearExternalAction
}) => {
  const [title, setTitle] = useState(initialTitle);
  const [tagsInput, setTagsInput] = useState(initialTags.join(', '));
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current && !contentRef.current.innerHTML && initialContent) {
        contentRef.current.innerHTML = initialContent;
    }
  }, [initialContent]);

  useEffect(() => {
    if (externalAction && contentRef.current) {
        document.execCommand('styleWithCSS', false, 'true');
        
        switch (externalAction) {
            case 'bold':
                document.execCommand('bold', false);
                break;
            case 'italic':
                document.execCommand('italic', false);
                break;
            case 'sketch':
                // Insert a sepia placeholder image
                const randomId = Math.floor(Math.random() * 1000);
                const imgHtml = `<div class="my-8 flex justify-center"><img src="https://picsum.photos/seed/${randomId}/400/300?grayscale&blur=2" class="sepia rounded shadow-sm opacity-80" /></div><p><br/></p>`;
                document.execCommand('insertHTML', false, imgHtml);
                break;
            case 'blockquote':
                document.execCommand('formatBlock', false, 'blockquote');
                break;
            case 'save':
                handleSave();
                break;
            case 'cancel':
                onCancel();
                break;
        }
        if (contentRef.current) {
            contentRef.current.focus();
        }
        clearExternalAction?.();
    }
  }, [externalAction]);

  const handleSave = () => {
    if (!contentRef.current) return;
    const content = contentRef.current.innerHTML;
    const tags = tagsInput.split(',').map(t => t.trim()).filter(t => t.length > 0);
    if (!title.trim() && !content.trim()) return; // Don't save empty
    onSave(title, content, tags);
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="flex-1 overflow-y-auto w-full h-full bg-sepia-50 animate-in fade-in zoom-in-95 duration-300">
      <div className="max-w-3xl mx-auto px-8 py-16 min-h-full flex flex-col">
        
        <div className="mb-8 text-center opacity-60 text-sm font-bold uppercase tracking-widest text-sepia-600">
            {currentDate}
        </div>

        <input 
            type="text"
            placeholder="Title of your reflection..."
            className="text-4xl font-bold text-sepia-800 bg-transparent border-none focus:ring-0 placeholder:text-sepia-300 text-center mb-8 w-full leading-tight"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
        />

        <div 
            ref={contentRef}
            contentEditable
            suppressContentEditableWarning
            className="flex-1 text-lg leading-relaxed text-sepia-700 outline-none prose-content min-h-[40vh]"
            data-placeholder="Start writing..."
        />

        <div className="mt-12 pt-6 border-t border-sepia-200">
            <label className="block text-xs font-bold uppercase text-sepia-400 mb-2">Tags (comma separated)</label>
            <input 
                type="text"
                placeholder="journal, ideas, memory..."
                className="w-full bg-transparent border-b border-sepia-200 focus:border-sepia-500 px-0 py-2 text-sepia-700 focus:ring-0 placeholder:text-sepia-300 transition-colors"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
            />
        </div>

        <div className="h-24"></div> {/* Spacer for floating toolbar */}
      </div>
    </div>
  );
};

export default Editor;