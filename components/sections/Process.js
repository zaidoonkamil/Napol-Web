'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import Icon from '@/components/Icon';
import Reveal from '@/components/motion/Reveal';
import { Balls } from '@/components/motion/primitives';
import SectionHeading from './SectionHeading';

// Drawn right → left (forward in Arabic); mirrored for English.
const PATH = 'M1150 70 C1060 70 1040 150 930 150 S 760 50 660 50 S 480 150 380 150 S 190 60 50 60';

export default function Process({ tx, isAr }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const along = useTransform(p, (v) => `${Math.min(1, Math.max(0, v)) * 100}%`);

  return (
    <section className="sec sec-process" id="process">
      <Balls
        items={[
          { x: -8, y: -10, size: 'clamp(200px, 28vw, 440px)', color: 'rgba(253,215,2,.08)', drift: 40 },
          { x: 30, y: 14, size: 'clamp(18px, 2.4vw, 36px)', color: 'var(--blue-bright)', drift: 120 },
        ]}
      />
      <div className="container">
        <SectionHeading tag={tx.tag} title={tx.title} accent={tx.accent} sub={tx.sub} />

        <div ref={ref} className="road">
          <svg viewBox="0 0 1200 200" className="road-svg" style={{ transform: isAr ? 'none' : 'scaleX(-1)' }} aria-hidden="true">
            <defs>
              <linearGradient id="road-grad" x1="1" x2="0">
                <stop offset="0" stopColor="#4a45ff" />
                <stop offset=".5" stopColor="#8f95ff" />
                <stop offset="1" stopColor="#fdd702" />
              </linearGradient>
            </defs>
            <path d={PATH} fill="none" stroke="rgba(160,168,255,.14)" strokeWidth="14" strokeLinecap="round" />
            <path d={PATH} fill="none" stroke="rgba(160,168,255,.25)" strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round" />
            <motion.path d={PATH} fill="none" stroke="url(#road-grad)" strokeWidth="14" strokeLinecap="round" style={{ pathLength: p }} />
            <motion.g style={{ offsetPath: `path("${PATH}")`, offsetDistance: along, offsetRotate: 'auto 180deg' }}>
              <circle r="30" fill="#fdd702" />
              <circle r="38" fill="none" stroke="#fdd702" strokeOpacity=".35" strokeWidth="2" />
              <path d="M6 -10 L-6 0 L6 10" fill="none" stroke="#0a0a3a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </motion.g>
          </svg>

          <div className="road-rail" aria-hidden="true">
            <motion.span style={{ scaleY: p }} />
          </div>

          <ol className="road-steps">
            {tx.steps.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 130}>
                  <span className={`road-num rn-${i}`}>
                    <Icon name={s.icon} size={24} />
                  </span>
                  <span className="road-step-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
