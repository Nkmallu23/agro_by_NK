import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4 animate-fade-in">
      {/* Spinner */}
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-green-200 border-t-green-600 animate-spin" />
        <span className="absolute inset-0 flex items-center justify-center text-lg">
          🌾
        </span>
      </div>

      {/* Text */}
      <p className="text-green-700 font-medium text-sm animate-pulse">
        Loading...
      </p>
    </div>
  );
}
