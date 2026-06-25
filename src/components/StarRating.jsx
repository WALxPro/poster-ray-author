import { Star } from 'lucide-react';

export default function StarRating({ rating = 5, size = 18 }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'text-gold fill-gold' : 'text-gold/25'}
        />
      ))}
    </div>
  );
}
