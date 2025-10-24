
import React, { useRef } from 'react';

interface HighlightEditorProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  highlightedHtml: { __html: string };
}

// Common styles for both textarea and the highlight div for perfect alignment
const editorStyles = "p-4 font-mono text-base leading-relaxed bg-transparent border-0 rounded-lg w-full h-full whitespace-pre-wrap break-words overflow-auto";

const HighlightEditor: React.FC<HighlightEditorProps> = ({ value, onChange, highlightedHtml }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  return (
    <div className="relative w-full h-full">
      <div
        ref={highlightRef}
        className={`${editorStyles} absolute inset-0 z-0 text-black pointer-events-none`}
        dangerouslySetInnerHTML={highlightedHtml}
      />
      <textarea
        ref={textareaRef}
        value={value}
        onChange={onChange}
        onScroll={handleScroll}
        spellCheck="false"
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        className={`${editorStyles} absolute inset-0 z-10 resize-none text-transparent caret-blue-600 bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        placeholder="Start writing your text here..."
      />
    </div>
  );
};

export default HighlightEditor;
