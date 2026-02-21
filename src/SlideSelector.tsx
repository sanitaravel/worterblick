import React from 'react';

const slides = [
  { title: 'Welcome', content: 'Welcome to Wörterblick!' },
  { title: 'Features', content: 'Learn German vocabulary with visual aids.' },
  { title: 'Get Started', content: 'Sign up to begin your journey.' },
];

interface SlideSelectorProps {
  current: number;
  onSelect: (idx: number) => void;
}

export function SlideSelector({ current, onSelect }: SlideSelectorProps) {
  const [hovered, setHovered] = React.useState<number | null>(null);
  return (
    <div
      className="slide-selector absolute top-1/2 right-8 transform -translate-y-1/2 z-1000 flex flex-col items-end p-0"
    >
      {slides.map((slide, idx) => (
        <div
          key={slide.title}
          className="flex items-center my-2"
          onMouseEnter={() => setHovered(idx)}
          onMouseLeave={() => setHovered(null)}
        >
          <span
            className={`bg-white border border-gray-300 rounded px-2 py-0.5 text-sm shadow mr-0.5 whitespace-nowrap inline-block min-w-15 transition-all duration-300 ease-[cubic-bezier(.68,-0.55,.27,1.55)] ${
              hovered === idx
                ? 'opacity-100 -translate-x-4.5 pointer-events-auto'
                : 'opacity-0 translate-x-0 pointer-events-none'
            }`}
            >
            {slide.title}
          </span>
          <button
            className={`w-6 h-6 rounded-full border-2 cursor-pointer relative transition-colors duration-200 ${
              idx === current ? 'border-blue-500 bg-blue-500' : 'border-gray-300 bg-white'
            } ${hovered === idx ? 'ml-2' : 'ml-0'}`}
            onClick={() => onSelect(idx)}
            aria-label={slide.title}
          />
        </div>
      ))}
    </div>
  );
}

export { slides };
