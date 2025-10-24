
import React, { useState } from 'react';
import { useHighlighter } from './hooks/useHighlighter';
import HighlightEditor from './components/HighlightEditor';

const App: React.FC = () => {
  const [mainText, setMainText] = useState(
    'This is a sample text for demonstration purposes. React is a powerful library for building user interfaces. Tailwind CSS makes styling fast and efficient. This editor highlights words in real-time. Try adding "React", "Tailwind", or "editor" to the list below.'
  );
  const [highlightWords, setHighlightWords] = useState('React, Tailwind, editor');

  const highlightedHtml = useHighlighter(mainText, highlightWords);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto flex flex-col h-screen">
        <header className="mb-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">Dynamic Text Highlighter</h1>
          <p className="mt-2 text-lg text-gray-600">Instantly see your custom keywords highlighted as you type.</p>
        </header>

        <main className="flex-grow grid grid-cols-1 md:grid-cols-3 gap-6 h-[75vh] min-h-[500px]">
          <div className="md:col-span-2 shadow-lg rounded-lg bg-white p-2">
            <HighlightEditor
              value={mainText}
              onChange={(e) => setMainText(e.target.value)}
              highlightedHtml={highlightedHtml}
            />
          </div>

          <div className="flex flex-col gap-4 bg-white p-6 shadow-lg rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-800">Highlight Words</h2>
            <p className="text-sm text-gray-500 -mt-2">
              Enter words separated by commas, spaces, or new lines. The highlighting is case-insensitive.
            </p>
            <textarea
              value={highlightWords}
              onChange={(e) => setHighlightWords(e.target.value)}
              className="w-full flex-grow p-3 font-sans text-base border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              placeholder="e.g., react, tailwind, awesome"
            />
          </div>
        </main>
        
        <footer className="text-center mt-6 text-gray-500 text-sm">
          <p>Built with React, TypeScript, and Tailwind CSS.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
