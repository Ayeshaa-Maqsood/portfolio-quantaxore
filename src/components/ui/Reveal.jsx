import { useInView } from '../../hooks/useInView';

/**
 * Fades + lifts its children into place when scrolled into view.
 * `delay` is in ms. Reduced-motion users get the content without movement (see CSS).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
