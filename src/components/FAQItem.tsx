import React, { useId, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

type FAQItemProps = {
  title: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
};

const ChevronRight: React.FC<{ size?: number; rotate?: boolean }> = ({ size = 36, rotate = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ transform: rotate ? 'rotate(90deg)' : undefined, transition: 'transform 180ms ease' }}
    aria-hidden
  >
    <path d="M9 6l6 6-6 6" stroke="#F2619C" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FAQItem: React.FC<FAQItemProps> = ({ title, children, defaultOpen = false, className }) => {
  const [open, setOpen] = useState(!!defaultOpen);
  const contentId = useId();
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const popRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);

  function toggle() {
    setOpen((v) => !v);
  }

  useEffect(() => {
    if (!open) return;
    function update() {
      const btn = btnRef.current;
      if (!btn) return setPos(null);
      const rect = btn.getBoundingClientRect();
      const viewportW = window.innerWidth;
      const preferredW = Math.min(520, Math.max(320, Math.floor(viewportW * 0.45)));
      const scrollX = window.scrollX || window.pageXOffset;
      const scrollY = window.scrollY || window.pageYOffset;

      let left = rect.left + scrollX + rect.width / 2 - preferredW / 2;
      left = Math.max(12 + scrollX, Math.min(left, viewportW - preferredW - 12 + scrollX));
      const top = rect.bottom + 12 + scrollY;
      setPos({ top, left, width: preferredW });
    }

    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      const target = e.target as Node | null;
      if (!target) return;
      if (btnRef.current && btnRef.current.contains(target)) return;
      if (popRef.current && popRef.current.contains(target)) return;
      setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div style={{ width: '100%' }} className={className}>
      <div
        style={{
          background: '#FFFFFF',
          borderRadius: '0.625rem',
          padding: '1.25rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <button
          ref={btnRef}
          onClick={toggle}
          aria-expanded={open}
          aria-controls={contentId}
          style={{
            all: 'unset',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            width: '100%',
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              id={contentId + '-label'}
              style={{
                color: '#3B0026',
                fontFamily: 'Outfit, sans-serif',
                fontSize: '2.4rem',
                fontWeight: 500,
                lineHeight: '100%',
              }}
            >
              {title}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <ChevronRight size={36} rotate={open} />
          </div>
        </button>
      </div>

      {open && pos
        ? createPortal(
            <div
              ref={popRef}
              role="dialog"
              aria-labelledby={contentId + '-label'}
              style={{
                position: 'absolute',
                top: pos.top,
                left: pos.left,
                width: pos.width,
                zIndex: 9999,
                background: '#FFFFFF',
                borderRadius: '0.625rem',
                boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                padding: '1.25rem 1.5rem',
                color: '#3B0026',
                fontFamily: 'Outfit, sans-serif',
                fontSize: '1.6rem',
                lineHeight: '1.35',
              }}
            >
              {children}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
};

export default FAQItem;
