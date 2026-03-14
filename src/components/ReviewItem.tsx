import React from 'react';
import { Star } from 'lucide-react';

type Props = {
  name: string;
  role?: string;
  text: string;
  rating?: number;
  avatarSrc?: string;
  onShare?: () => void;
};

const ReviewItem: React.FC<Props> = ({ name, role, text, rating = 5, avatarSrc, onShare }) => {
  const stars = Array.from({ length: 5 }).map((_, i) => (
    <Star key={i} size={16} className={i < rating ? 'text-[#F2619C] fill-current' : 'text-gray-300'} />
  ));

  return (
    <article
      role={onShare ? 'button' : undefined}
      tabIndex={onShare ? 0 : undefined}
      onClick={() => onShare && onShare()}
      onKeyDown={(e) => {
        if (!onShare) return;
        if (e.key === 'Enter' || e.key === ' ') onShare();
      }}
      className="review-card snap-center bg-white/90 sm:backdrop-blur-sm rounded-2xl p-6 sm:shadow-[0_8px_30px_rgba(11,6,22,0.08)] shrink-0 w-[86vw] max-w-105 sm:w-auto flex flex-col overflow-hidden"
    >
      <div className="flex gap-4 items-start">
        <div className="shrink-0">
          <div className="w-14 h-14 rounded-full bg-[#F2619C]/10 flex items-center justify-center overflow-hidden">
            {avatarSrc ? (
              <img src={avatarSrc} alt={`Avatar ${name}`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-[#F2619C] text-white flex items-center justify-center font-bold">{name[0]}</div>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-sm font-semibold text-[#3B0026]">{name}</div>
              {role && <div className="text-xs text-gray-500">{role}</div>}
            </div>
            <div className="flex items-center gap-1">{stars}</div>
          </div>

          <p className="mt-3 text-[1.5rem] text-[#3B0026] leading-snug">{text}</p>
        </div>
      </div>
    </article>
  );
};

export default ReviewItem;
