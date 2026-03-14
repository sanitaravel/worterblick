import { useRef, useState } from 'react';
import img1 from '../assets/what_is_worterblick/1.png';
import img2 from '../assets/what_is_worterblick/2.png';
import img3 from '../assets/what_is_worterblick/3.png';
import img4 from '../assets/what_is_worterblick/4.png';

type NavProps = { onUp: () => void; onDown: () => void };

export default function WhatIsWorterblick({}: NavProps) {
  const images = [img1, img2, img3, img4];
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const deltaX = useRef(0);
  const threshold = 50; // px to consider a swipe

  function go(prev: boolean) {
    setIndex((i) => {
      if (prev) return i === 0 ? images.length - 1 : i - 1;
      return i === images.length - 1 ? 0 : i + 1;
    });
  }

  function onTouchStart(e: React.TouchEvent) {
    startX.current = e.touches[0].clientX;
    deltaX.current = 0;
  }

  function onTouchMove(e: React.TouchEvent) {
    if (startX.current === null) return;
    deltaX.current = e.touches[0].clientX - startX.current;
  }

  function onTouchEnd() {
    if (Math.abs(deltaX.current) > threshold) {
      if (deltaX.current > 0) go(true);
      else go(false);
    }
    startX.current = null;
    deltaX.current = 0;
  }

  return (
    <section aria-labelledby="what-is-title" className="w-full h-full flex flex-col justify-center items-center bg-[#F2619C] px-6 py-8">
      <div className="px-2 w-full max-w-5xl">
        <div className="text-center -translate-y-2">
          <h1
            id="what-is-title"
            className="text-[#FFFFF9] text-center font-extrabold text-[2.2rem] sm:text-[3.2rem] md:text-[6rem] leading-[85%] tracking-[-0.04rem] md:whitespace-nowrap "
            style={{ fontFamily: 'Outfit', fontStyle: 'normal' }}
          >
            Best way to study online
          </h1>

          <p
            className="text-[#FFFFF9] text-center font-medium text-[1.2rem] sm:text-[1.8rem] md:text-[3rem] leading-[100%] mt-2"
            style={{ fontFamily: 'Outfit' }}
          >
            Learn. Understand. Use.
          </p>
        </div>

        {/* Desktop / tablet layout: original static grid of images */}
        <div className="mt-6 hidden md:flex flex-row items-center justify-center gap-12">
          <img src={img1} alt="what is 1" className="w-64 h-auto object-contain" />
          <img src={img2} alt="what is 2" className="w-64 h-auto object-contain" />
          <img src={img3} alt="what is 3" className="w-64 h-auto object-contain" />
          <img src={img4} alt="what is 4" className="w-64 h-auto object-contain" />
        </div>

          <div className="mt-2 flex justify-center gap-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`w-2 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>

        {/* Mobile-only carousel (visible on small screens) */}
        <div className="mt-4 md:hidden">
          <div
            className="relative w-full overflow-hidden touch-pan-y"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex transition-transform duration-300"
              style={{ transform: `translateX(${-index * 100}%)` }}
            >
              {images.map((src, i) => (
                <div key={i} className="shrink-0 w-full flex justify-center">
                  <img
                    src={src}
                    alt={`what is ${i + 1}`}
                    className="w-11/12 h-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
