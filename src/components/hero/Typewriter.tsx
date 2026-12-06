'use client';

import { useEffect, useState } from 'react';

const WORD = 'Gymkhana';
const TYPING_SPEED_MS = 150;

export function TypewriterHeading() {
  const [typed, setTyped] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setTyped(WORD);
      setDone(true);
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTyped(WORD.slice(0, index));

      if (index >= WORD.length) {
        window.clearInterval(timer);
        setDone(true);
      }
    }, TYPING_SPEED_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <h1
      className='text-[2.5rem] font-bold leading-[1] tracking-tight lg:text-7xl'
      aria-label={`Welcome to ${WORD}`}
    >
      <span aria-hidden='true'>Welcome to </span>
      <span
        aria-hidden='true'
        className='text-inherit'
      >
        {typed}
      </span>
      <span
        aria-hidden='true'
        className={
          done
            ? 'typewriter-caret typewriter-caret-blink'
            : 'typewriter-caret'
        }
      />
    </h1>
  );
}

export default TypewriterHeading;
