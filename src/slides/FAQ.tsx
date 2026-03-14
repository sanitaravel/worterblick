import React, { useEffect, useState } from 'react';
import FAQItem from '../components/FAQItem';

const FAQ: React.FC<{ onUp: () => void; onDown: () => void }> = () => {
  const [tileSize, setTileSize] = useState(200);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const TARGET = 180; // preferred approximate glyph size in px

    function recalc() {
      const w = window.innerWidth || document.documentElement.clientWidth;
      const h = window.innerHeight || document.documentElement.clientHeight;

      const cols = Math.max(1, Math.ceil(w / TARGET));
      const rows = Math.max(1, Math.ceil(h / TARGET));

      const tileW = Math.ceil(w / cols);
      const tileH = Math.ceil(h / rows);

      const newTile = Math.max(40, Math.min(tileW, tileH));
      setTileSize((prev) => (prev === newTile ? prev : newTile));
    }

    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, []);

  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='${tileSize}' height='${tileSize}' viewBox='0 0 320.34 364' preserveAspectRatio='xMidYMid slice'>
      <rect width='320.34' height='364' fill='#FFFBA2'/>
      <path d='M142.688 211.2L138.288 135.2H158.288C163.888 135.2 168.821 134.267 173.088 132.4C177.355 130.267 180.555 127.333 182.688 123.6C185.088 119.867 186.288 115.6 186.288 110.8C186.288 105.733 185.088 101.467 182.688 98C180.555 94.2667 177.488 91.4667 173.488 89.6C169.755 87.7333 165.221 86.8 159.888 86.8C150.821 86.8 142.421 89.6 134.688 95.2C126.955 100.8 120.555 107.733 115.488 116L72.6881 74.4C80.6881 59.2 92.2881 46.6667 107.488 36.8C122.955 26.6667 141.488 21.6 163.088 21.6C180.688 21.6 196.288 25.4667 209.888 33.2C223.488 40.6667 234.021 50.8 241.488 63.6C249.221 76.1333 253.088 90.1333 253.088 105.6C253.088 122.133 249.755 136 243.088 147.2C236.688 158.4 228.021 167.333 217.088 174C206.421 180.667 194.688 185.467 181.888 188.4L199.488 162.8L196.288 211.2H142.688ZM169.488 322.4C158.021 322.4 148.421 318.533 140.688 310.8C133.221 303.067 129.488 293.467 129.488 282C129.488 270.533 133.221 260.933 140.688 253.2C148.421 245.467 158.021 241.6 169.488 241.6C180.955 241.6 190.421 245.467 197.888 253.2C205.355 260.933 209.088 270.533 209.088 282C209.088 293.467 205.355 303.067 197.888 310.8C190.421 318.533 180.955 322.4 169.488 322.4Z' fill='#FFFFF9' fill-opacity='0.6'/>
    </svg>
  `;

  const bg = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

  return (
    <section className="slide faq relative min-h-screen bg-[#FFFBA2] overflow-hidden p-16">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-100"
        style={{ backgroundImage: `url("${bg}")`, backgroundRepeat: 'repeat', backgroundPosition: 'right top', backgroundSize: `${tileSize}px ${tileSize}px` }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <h1
          style={{
            margin: 0,
            color: '#F2619C',
            textAlign: 'center',
            fontFamily: 'Outfit, sans-serif',
            fontSize: '8rem',
            fontWeight: 800,
            lineHeight: '85%',
            letterSpacing: '-0.16rem',
          }}
        >
          FAQ
        </h1>
      </div>
      <div className="relative z-10 flex justify-center">
        <div className="w-[min(1100px,96%)] mt-14 grid gap-4">
          <FAQItem title="What is Wörterblick?">
            <p style={{ margin: 0 }}>
              Wörterblick is a free app to learn and understand German fast. Built for visual learners, it
              uses icons, colors, and quick interactions to help you learn and understand words quickly and use
              them immediately in simple phrases.
            </p>
          </FAQItem>

          <FAQItem title="Is it just flashcards?">
            <p style={{ margin: 0 }}>
              No. Flashcards help you recognize words. Wörterblick helps you understand and use them in context
              — so you learn faster and remember them in real life.
            </p>
          </FAQItem>

          <FAQItem title="How long are the lessons?">
            <p style={{ margin: 0 }}>
              Most lessons take 3–7 minutes. Designed to help you learn fast, even on busy days — on the
              subway, between classes, or while waiting in line.
            </p>
          </FAQItem>

          <FAQItem title="What level is it for?">
            <p style={{ margin: 0 }}>
              Best for A1–B1 learners who want to understand more vocabulary, learn faster, and stop
              forgetting words.
            </p>
          </FAQItem>

          <FAQItem title="What kinds vocabulary topics do you offer?">
            <p style={{ margin: 0 }}>
              Practical, everyday vocabulary to help you learn and understand real situations fast: food and
              groceries, small talk, apartment viewings, and daily life in Germany.
            </p>
          </FAQItem>

          <FAQItem title="How much does it cost?">
            <p style={{ margin: 0 }}>Completely free.</p>
          </FAQItem>
        </div>
      </div>

      <div className="relative z-10 flex justify-center">
        <div className="w-[min(1100px,96%)] mt-10 flex justify-center">
          <button
            aria-label="Check out for free"
            onClick={() => {
              window.location.href = '/signup';
            }}
            className="rounded-[0.625rem] bg-[#F2619C] text-[#3B0026] font-[Outfit] text-[2.4rem] font-extrabold leading-none px-8 py-4 shadow-[0_6px_18px_rgba(242,97,156,0.14)]"
          >
            Check out for free
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
