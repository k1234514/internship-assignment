import React, { useState } from 'react';

export default function GalleryWidget() {
  const [images, setImages] = useState([
    'https://picsum.photos/400/400?random=1',
    'https://picsum.photos/400/400?random=2',
    'https://picsum.photos/400/400?random=3',
  ]);

  const addImage = () => {
    const url = prompt('Paste image URL:');
    if (url) setImages((s) => [...s, url]);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-6 shadow-neu">
      <div className="flex justify-between items-center mb-4">
        <h3 className="px-4 py-2 rounded-full bg-gray-700 font-semibold">Gallery</h3>

        <div className="flex items-center gap-3">
          <button onClick={addImage} className="px-4 py-2 rounded-full bg-gray-700 font-medium">
            + ADD IMAGE
          </button>
          <button className="w-10 h-10 rounded-full bg-gray-900">◀</button>
          <button className="w-10 h-10 rounded-full bg-gray-900">▶</button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {images.map((src, i) => (
          <div key={i} className="min-w-[140px] min-h-[140px] rounded-xl overflow-hidden bg-gray-700">
            <img src={src} alt={'img-'+i} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
