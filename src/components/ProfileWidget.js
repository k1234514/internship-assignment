import React, { useState } from 'react';

const tabs = [
  { key: 'about', label: 'About Me' },
  { key: 'experiences', label: 'Experiences' },
  { key: 'recommended', label: 'Recommended' },
];

export default function ProfileWidget() {
  const [active, setActive] = useState('about');

  const content = {
    about: (
      <p>
        Hi 👋 I'm <strong>Khushi Patil</strong>, a passionate Frontend Developer skilled in
        HTML, CSS, JavaScript, React, and UI design. I love transforming ideas into beautiful, functional interfaces.
      </p>
    ),
    experiences: (
      <ul className="list-disc pl-6 space-y-2">
        <li>Developed responsive web apps using React & Tailwind CSS</li>
        <li>Worked on live UI projects focused on user-centric design</li>
        <li>Completed multiple assignments on Figma-to-React conversion</li>
      </ul>
    ),
    recommended: (
      <p>
        I believe that consistent learning and hands-on practice create strong developers.
        My goal is to contribute creative ideas and quality code to impactful projects.
      </p>
    ),
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-neu">
      <div className="flex items-center gap-3 mb-4">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-5 py-2 rounded-full font-semibold transition-all text-sm ${
              active === t.key
                ? 'bg-gray-700 text-white shadow-inner'
                : 'bg-gray-900 text-gray-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="text-gray-300 text-sm leading-relaxed max-h-40 overflow-y-auto">
        {content[active]}
      </div>
    </div>
  );
}
