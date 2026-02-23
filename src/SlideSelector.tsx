import { slides } from './slides';

interface SlideSelectorProps {
  current: number;
  onSelect: (idx: number) => void;
}

export function SlideSelector({ current, onSelect }: SlideSelectorProps) {
  return (
    <div className="slide-selector absolute top-1/2 right-8 transform -translate-y-1/2 z-50 flex flex-col items-end p-0 gap-3">
      {slides.map((slide, idx) => (
        <div
          key={slide.title}
          className="group flex items-center"
        >
          <span
            className={`bg-[#FF58C5] text-[#FFFBA2] rounded-full px-3 py-1 text-sm shadow-md mr-3 transform transition-all duration-300 ease-out opacity-0 group-hover:opacity-100 group-hover:-translate-x-2 whitespace-nowrap`}
          >
            {slide.title}
          </span>

          <button
            className={`w-8 h-8 rounded-full border-2 cursor-pointer relative transition-all duration-200 flex items-center justify-center shadow-sm focus:outline-none focus:ring-4 focus:ring-[#FFFBA2]/40 ${
              idx === current ? 'bg-[#FF58C5] border-[#FF58C5] text-white scale-105' : 'bg-white border-gray-300 text-gray-600'
            } group-hover:translate-x-1`}
            onClick={() => onSelect(idx)}
            aria-label={slide.title}
          />
        </div>
      ))}
    </div>
  );
}

