export default function BuyButtons({
  amazonUrl,
  onWebsiteBuy,
  className = "",
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {amazonUrl && (
        <a
          href={amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 bg-gradient-to-r from-[#8B0000] to-[#C8102E] text-cream hover:shadow-[0_0_22px_-2px_rgba(200,16,46,0.6)] hover:-translate-y-0.5"
        >
          Amazon
        </a>
      )}

      {/* <button
        type="button"
        onClick={onWebsiteBuy}
        className="px-5 py-2.5 rounded-full border border-gold/50 text-[0.78rem] tracking-wide uppercase font-semibold text-gold-soft transition-all duration-300 hover:bg-gold hover:text-ink hover:shadow-[0_0_18px_rgba(212,175,55,0.5)]"
      >
        Buy on Website
      </button> */}
    </div>
  );
}