import { useEffect, useRef, useState } from 'react';

/**
 * Wraps children and fades/slides them in when scrolled into view.
 * direction: 'up' | 'left' | 'right'
 */
export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const dirClass = direction === 'left' ? 'left' : direction === 'right' ? 'right' : '';

  return (
    <div
      ref={ref}
      className={`reveal ${dirClass} ${visible ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
