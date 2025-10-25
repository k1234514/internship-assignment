import React from 'react';
import ProfileWidget from './components/ProfileWidget';
import GalleryWidget from './components/GalleryWidget';

export default function App() {
  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#0f1720' }}>
      {/* Top Header */}
      <header className="p-4 text-right font-semibold text-gray-200">
        Khushi Patil | Frontend Developer Intern
      </header>

      <div className="mx-auto max-w-6xl flex gap-8 mt-4">
        {/* Left half - intentionally empty for laptop layout */}
        <div className="w-1/2 hidden md:block"></div>

        {/* Right half - widgets */}
        <div className="w-1/2 flex flex-col gap-8">
          <ProfileWidget />
          <GalleryWidget />
        </div>
      </div>
    </div>
  );
}
