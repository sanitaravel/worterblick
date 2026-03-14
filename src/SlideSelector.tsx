import { slides } from './slides';

interface SlideSelectorProps {
  current: number;
  onSelect: (idx: number) => void;
}

export function SlideSelector({ current, onSelect }: SlideSelectorProps) {
  return (
    <div className="slide-selector fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex flex-row items-center p-0 gap-3 sm:absolute sm:top-1/2 sm:right-8 sm:left-auto sm:bottom-auto sm:flex-col sm:items-end sm:translate-x-0 sm:-translate-y-1/2">
      {slides.map((slide, idx) => (
        <div key={slide.title} className="group flex items-center">
          <span
            className={`hidden sm:inline-block bg-[#FF58C5] text-[#FFFBA2] rounded-full px-3 py-1 text-sm shadow-md mr-3 transform transition-all duration-300 ease-out opacity-0 sm:group-hover:opacity-100 sm:group-hover:-translate-x-2 whitespace-nowrap`}
          >
            {slide.title}
          </span>

          <button
            type="button"
            className={`w-8 h-8 sm:w-10 sm:h-10 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full border-2 cursor-pointer relative transform transition-all duration-200 flex items-center justify-center shadow-sm focus:outline-none focus:ring-4 focus:ring-[#FFFBA2]/40 ${
              idx === current
                ? 'bg-[#FF58C5] border-[#FF58C5] text-white scale-105 sm:scale-110 md:scale-105'
                : 'bg-white border-gray-300 text-gray-600'
            } sm:group-hover:translate-x-1`}
            onClick={() => onSelect(idx)}
            aria-label={slide.title}
            aria-current={idx === current ? 'true' : undefined}
          />
        </div>
      ))}
    </div>
  );
}

