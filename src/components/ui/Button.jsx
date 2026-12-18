import { useRef } from 'react';
import { HiArrowUpRight } from 'react-icons/hi2';

/**
 * Link styled as a button. `variant` is 'primary' | 'ghost'.
 * `magnetic` makes it drift slightly toward the cursor (pointer devices only, via CSS guard).
 */
export default function Button({
  href,
  variant = 'primary',
  magnetic = false,
  arrow = true,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (!magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
    ref.current.style.setProperty('--mx', `${x}px`);
    ref.current.style.setProperty('--my', `${y}px`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty('--mx', '0px');
    ref.current?.style.setProperty('--my', '0px');
  };

  return (
    <a
      ref={ref}
      href={href}
      className={`btn btn--${variant} ${magnetic ? 'btn--magnetic' : ''} ${className}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...rest}
    >
      <span className="btn__label">{children}</span>
      {arrow && (
        <span className="btn__icon" aria-hidden="true">
          <HiArrowUpRight />
        </span>
      )}
    </a>
  );
}
