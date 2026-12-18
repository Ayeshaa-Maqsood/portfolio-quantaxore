import { useEffect, useState } from 'react';

/**
 * Headline revealed word by word, each word rising out of a mask.
 * Lines are arrays of words; words wrapped in `em` get the brand accent.
 */
export function KineticHeadline({ lines, label, startDelay = 150 }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShown(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  let n = 0;
  return (
    <h1 className={`kh ${shown ? 'is-in' : ''}`} aria-label={label}>
      {lines.map((line, li) => (
        <span className="kh__line" key={li} aria-hidden="true">
          {line.map((w) => {
            const accent = typeof w === 'object';
            const text = accent ? w.em : w;
            const i = n++;
            return (
              <span className="kh__mask" key={i}>
                <span className={`kh__word ${accent ? 'kh__word--accent' : ''}`} style={{ '--i': i }}>
                  {text}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

/** A word slot that rolls vertically through `words`. Static list when motion is reduced. */
export function WordRotator({ prefix, words, interval = 2600, reduced }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => setIndex((v) => (v + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [reduced, interval, words.length]);

  const plain = `${prefix} ${words.join(' ').toLowerCase()}`;

  return (
    <p className="rotator">
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true" className="rotator__prefix">
        {prefix}
      </span>{' '}
      {reduced ? (
        <span aria-hidden="true" className="rotator__static">
          {words.join(' ')}
        </span>
      ) : (
        <span className="rotator__slot" aria-hidden="true">
          {words.map((w, i) => {
            const prev = (index - 1 + words.length) % words.length;
            const state = i === index ? 'is-active' : i === prev ? 'is-leaving' : '';
            return (
              <span key={w} className={`rotator__word ${state}`}>
                {w}
              </span>
            );
          })}
        </span>
      )}
    </p>
  );
}
