import { useRef } from 'react';

export default function BookCover({ children, ratio = '2/3', className = '' }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale(1.03)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'rotateY(0) rotateX(0) scale(1)';
  };

  return (
    <div style={{ perspective: '1200px' }}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ aspectRatio: ratio, transitionProperty: 'transform, box-shadow' }}
        className={`relative rounded-md overflow-hidden border border-gold/40 cursor-pointer duration-200
          shadow-[0_20px_50px_rgba(0,0,0,0.55)] hover:shadow-[0_30px_70px_rgba(200,16,46,0.35)] ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
