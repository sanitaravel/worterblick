import React, { useId, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronRight } from 'lucide-react';

type FAQItemProps = {
  title: string;
  children?: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
};

// using lucide-react's ChevronRight icon

const FAQItem: React.FC<FAQItemProps> = ({ title, children, defaultOpen = false, className }) => {
  const [open, setOpen] = useState(!!defaultOpen);
  const [isMobile, setIsMobile] = useState(false);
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
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 640px)');
    const update = () => setIsMobile(!!mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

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

  if (isMobile) {
    return (
      <section aria-labelledby={contentId + '-label'} className={`${className ?? ''} w-[min(88vw,520px)] shrink-0 snap-center mx-2 first:ml-4 last:mr-4 overflow-visible`}> 
        <header className="bg-white rounded-[0.625rem] p-5">
          <div id={contentId + '-label'} className="text-[#3B0026] text-[1.8rem] font-medium leading-none">
            {title}
          </div>
        </header>

        <div className="bg-white rounded-[0.625rem] mt-3 p-4 text-[#3B0026] text-[1.6rem] leading-[1.35]">
          {children}
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby={contentId + '-label'} className={`${className ?? ''} w-full`}>
      <div className="bg-white rounded-[0.625rem] p-5 flex items-center justify-between cursor-pointer select-none">
        <button
          ref={btnRef}
          onClick={toggle}
          aria-expanded={open}
          aria-controls={contentId}
          className="w-full flex items-center gap-5 all-unset"
        >
          <div className="flex-1">
            <div id={contentId + '-label'} className="text-[#3B0026] text-[2.4rem] font-medium leading-none">
              {title}
            </div>
          </div>

          <div className="flex items-center">
            <ChevronRight size={36} color="#F2619C" strokeWidth={3} style={{ transform: open ? 'rotate(90deg)' : undefined, transition: 'transform 180ms ease' }} aria-hidden />
          </div>
        </button>
      </div>

      {open && pos
        ? createPortal(
            <div
              ref={popRef}
              role="dialog"
              aria-labelledby={contentId + '-label'}
              style={{ position: 'absolute', top: pos.top, left: pos.left, width: pos.width }}
              className="z-50 bg-white rounded-[0.625rem] shadow-[0_10px_30px_rgba(0,0,0,0.12)] p-4 text-[#3B0026] text-[1.6rem] leading-[1.35]"
            >
              {children}
            </div>,
            document.body,
          )
        : null}
    </section>
  );
};

export default FAQItem;
