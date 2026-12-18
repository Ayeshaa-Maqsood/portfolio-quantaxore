export default function Logo({ className = '' }) {
  return (
    <a href="#top" className={`logo ${className}`} aria-label="QuantaXore, back to top">
      <img
        src="/logos/quantaxore-mark.png"
        alt=""
        width="200"
        height="135"
        className="logo__mark"
      />
      <span className="logo__word">
        Quanta<span>Xore</span>
      </span>
    </a>
  );
}
