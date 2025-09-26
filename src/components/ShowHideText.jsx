import React, { useState } from 'react';

function ShowHideText() {
  const [showText, setShowText] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      {showText && (
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Hello, World!
        </h1>
      )}

      <button
        onClick={() => setShowText(!showText)}
        className="px-6 py-2 bg-blue-600 text-white text-lg rounded hover:bg-blue-700 transition"
      >
        {showText ? 'Hide' : 'Show'} Text
      </button>
    </div>
  );
}

export default ShowHideText;
