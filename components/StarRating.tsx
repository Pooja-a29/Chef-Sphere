
import React from 'react';

interface StarRatingProps {
  rating: number | null;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, size = 'sm', showNumber = true }) => {
  if (rating === null) return <span className="text-slate-700 italic text-[10px] uppercase tracking-widest font-black">Archive Partial</span>;

  const sizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-5 h-5',
    lg: 'w-8 h-8'
  };

  const textSizes = {
    sm: 'text-[10px]',
    md: 'text-sm',
    lg: 'text-2xl'
  };

  return (
    <div className="flex items-center space-x-3 group/stars">
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`${sizes[size]} transition-all duration-500 ease-out ${
              star <= Math.round(rating) 
                ? 'text-indigo-400 drop-shadow-[0_0_10px_rgba(129,140,248,0.6)]' 
                : 'text-slate-800'
            } group-hover/stars:scale-110`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      {showNumber && (
        <span className={`font-mono font-black ${textSizes[size]} ${size === 'lg' ? 'text-white' : 'text-slate-500'} tracking-tighter transition-colors group-hover/stars:text-indigo-300`}>
          {rating.toFixed(1)} <span className="opacity-40">{size === 'lg' ? '' : '/ 5.0'}</span>
        </span>
      )}
    </div>
  );
};

export default StarRating;
