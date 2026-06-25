export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="42" height="42" viewBox="0 0 100 100" fill="none" className="flex-none">
        <circle cx="50" cy="50" r="47" stroke="#D4AF37" strokeWidth="2" />
        <path d="M28 34c8-4 16-3 22 2v34c-6-5-14-6-22-2V34z" stroke="#D4AF37" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M72 34c-8-4-16-3-22 2v34c6-5 14-6 22-2V34z" stroke="#D4AF37" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M50 36v34" stroke="#D4AF37" strokeWidth="1.4" />
        {/* quill with subtle cross integrated into the shaft */}
        <path d="M58 22c4 6 4 12 0 18-2-6-2-12 0-18z" fill="#D4AF37" />
        <path d="M58 22 L70 64" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
        <path d="M63 38h7M63 44h7" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-serif text-gold-soft tracking-[0.12em] text-[12px] sm:text-[1.02rem] leading-tight">
        RAYMOND E. ALLEN
        <small className="block text-[0.58rem] tracking-[0.4em] text-gold font-semibold mt-0.5">S R .</small>
      </span>
    </div>
  );
}
