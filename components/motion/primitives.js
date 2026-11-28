'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/* ---------------------------------------------------------------
   useInViewOnce — true once the element enters the viewport
   --------------------------------------------------------------- */
export function useInViewOnce(ref, margin = '0px 0px -12% 0px') {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
  return seen;
}

/* ---------------------------------------------------------------
   SplitWords — words rise out of a mask (never splits Arabic letters)
   Animates when an ancestor Reveal turns data-rv="in".
   --------------------------------------------------------------- */
export function SplitWords({ text, start = 0 }) {
  return (
    <>
      {String(text)
        .split(' ')
        .map((word, i) => (
          <span key={i}>
            <span className="word-mask">
              <span className="word" style={{ '--i': start + i }}>
                {word}
              </span>
            </span>{' '}
          </span>
        ))}
    </>
  );
}

/* ---------------------------------------------------------------
   LitText — words light up as the paragraph is scrolled through
   --------------------------------------------------------------- */
function LitWord({ text, range, progress }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span className="lit-word" style={{ opacity }}>
      {text}{' '}
    </motion.span>
  );
}

export function LitText({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.88', 'end 0.5'] });
  const words = String(text).trim().split(/\s+/);
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <LitWord
          key={`${i}-${word}`}
          text={word}
          progress={scrollYProgress}
          range={[(i / words.length) * 0.92, Math.min(1, (i + 3) / words.length)]}
        />
      ))}
    </p>
  );
}

/* ---------------------------------------------------------------
   Magnetic — pulls its child toward the mouse
   --------------------------------------------------------------- */
export function Magnetic({ children, strength = 0.25, className = '' }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 16, mass: 0.4 });
  return (
    <motion.span
      className={`magnetic ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== 'mouse') return;
        const b = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - b.left - b.width / 2) * strength);
        y.set((e.clientY - b.top - b.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ---------------------------------------------------------------
   Odometer — rolling digits; resting HTML is the real number
   --------------------------------------------------------------- */
export function Odometer({ value, className = '' }) {
  const ref = useRef(null);
  const seen = useInViewOnce(ref);
  return (
    <span ref={ref} dir="ltr" className={`odo ${className}`} data-run={seen || undefined}>
      <span className="sr-only">{value}</span>
      {String(value)
        .split('')
        .map((ch, i) =>
          /\d/.test(ch) ? (
            <span key={i} className="odo-cell" aria-hidden="true">
              <span className="odo-ghost">{ch}</span>
              <span className="odo-strip" style={{ '--d': Number(ch), '--i': i }}>
                {Array.from({ length: 20 }, (_, n) => (
                  <span key={n}>{n % 10}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          )
        )}
    </span>
  );
}

/* ---------------------------------------------------------------
   Balls — flat brand circles drifting at different scroll speeds
   --------------------------------------------------------------- */
function Ball({ ball, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [ball.drift, -ball.drift]);
  return (
    <span
      ref={ref}
      className="ball"
      style={{ left: `${ball.x}%`, top: `${ball.y}%`, width: ball.size, height: ball.size }}
    >
      <motion.span className="ball-move" style={{ y }}>
        <span
          className={`ball-dot ${ball.ring ? 'is-ring' : ''}`}
          style={{ '--c': ball.color, animationDelay: `${index * -1.7}s` }}
        />
      </motion.span>
    </span>
  );
}

function StaticBall({ ball }) {
  return (
    <span className="ball" style={{ left: `${ball.x}%`, top: `${ball.y}%`, width: ball.size, height: ball.size }}>
      <span className={`ball-dot is-static ${ball.ring ? 'is-ring' : ''}`} style={{ '--c': ball.color }} />
    </span>
  );
}

/* On phones the balls stay still: no per-ball scroll tracking */
export function Balls({ items }) {
  const [small, setSmall] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px), (hover: none)');
    const update = () => setSmall(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return (
    <div className="balls" aria-hidden="true">
      {items.map((b, i) => (small ? <StaticBall key={i} ball={b} /> : <Ball key={i} ball={b} index={i} />))}
    </div>
  );
}

/* ---------------------------------------------------------------
   Tilt — 3D tilt + pointer-lit glow (reads --rx --ry --mx --my)
   --------------------------------------------------------------- */
export function Tilt({ children, className = '', max = 7, as: Tag = 'div', ...rest }) {
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const b = el.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width;
    const py = (e.clientY - b.top) / b.height;
    el.style.setProperty('--mx', `${e.clientX - b.left}px`);
    el.style.setProperty('--my', `${e.clientY - b.top}px`);
    el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`);
    el.dataset.live = '';
  };
  const onLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    delete el.dataset.live;
  };
  return (
    <Tag className={`tilt glow ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------------------------------------------------------------
   KineticBand — giant outlined words sliding with the scroll
   --------------------------------------------------------------- */
export function KineticBand({ lines }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const a = useTransform(p, [0, 1], ['4%', '-28%']);
  const b = useTransform(p, [0, 1], ['-28%', '4%']);
  return (
    <div ref={ref} className="kinetic" aria-hidden="true">
      <motion.div className="kinetic-line" style={{ x: a }}>
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i}>{lines[0]}</span>
        ))}
      </motion.div>
      <motion.div className="kinetic-line is-outline" style={{ x: b }}>
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i}>{lines[1]}</span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------------------------------------------------------------
   ScrollProgress — thin yellow bar at the top of the page
   --------------------------------------------------------------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}
