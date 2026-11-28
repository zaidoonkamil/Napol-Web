'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import Reveal from '@/components/motion/Reveal';
import { Balls, LitText, Odometer, Tilt, useInViewOnce } from '@/components/motion/primitives';
import SectionHeading from './SectionHeading';

const CODE = [
  [['kw', 'class '], ['ty', 'Zaidoon '], ['kw', 'extends '], ['ty', 'Developer'], ['p', ' {']],
  [['p', '  '], ['kw', 'final '], ['id', 'stack'], ['p', ' = ['], ['st', "'Flutter'"], ['p', ', '], ['st', "'Node.js'"], ['p', ', '], ['st', "'React'"], ['p', '];']],
  [['p', '  '], ['kw', 'final '], ['id', 'mode'], ['p', ' = '], ['ty', 'Work'], ['p', '.'], ['id', 'remote'], ['p', ';']],
  [],
  [['p', '  '], ['ty', 'Future'], ['p', '<'], ['ty', 'Product'], ['p', '> '], ['fn', 'build'], ['p', '('], ['ty', 'Idea '], ['id', 'idea'], ['p', ') '], ['kw', 'async'], ['p', ' {']],
  [['p', '    '], ['kw', 'final '], ['id', 'app'], ['p', ' = '], ['kw', 'await '], ['fn', 'design'], ['p', '('], ['id', 'idea'], ['p', ');']],
  [['p', '    '], ['kw', 'return '], ['fn', 'ship'], ['p', '('], ['id', 'app'], ['p', ');']],
  [['p', '  }']],
  [['p', '}']],
  [['cm', '// iOS • Android • Web  🚀']],
];

function CodeWindow({ title }) {
  const ref = useRef(null);
  const seen = useInViewOnce(ref, '0px 0px -20% 0px');
  const total = useMemo(() => CODE.reduce((n, line) => n + line.reduce((m, [, t]) => m + t.length, 0) + 1, 0), []);
  const [count, setCount] = useState(total);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setCount(0);
    let n = 0;
    const id = setInterval(() => {
      n += 2;
      setCount(n);
      if (n >= total) clearInterval(id);
    }, 22);
    return () => clearInterval(id);
  }, [seen, total]);

  let left = count;
  let caretPlaced = false;
  return (
    <div ref={ref} className="code-win" dir="ltr" aria-label="Code sample">
      <div className="code-bar">
        <span className="bframe-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-file">
          <Icon name="code" size={13} /> {title}
        </span>
      </div>
      <pre className="code-body">
        {CODE.map((line, li) => {
          const parts = [];
          for (let k = 0; k < line.length; k++) {
            const [c, t] = line[k];
            if (left <= 0) break;
            const shown = t.slice(0, left);
            left -= shown.length;
            parts.push(
              <span key={k} className={`tk-${c}`}>
                {shown}
              </span>
            );
          }
          const lineDone = left > 0;
          if (lineDone) left -= 1;
          const showCaret = !caretPlaced && (!lineDone || li === CODE.length - 1);
          if (showCaret) caretPlaced = true;
          return (
            <div key={li} className="code-line">
              <span className="code-ln">{li + 1}</span>
              <span>
                {parts}
                {showCaret && <span className="caret" />}
              </span>
            </div>
          );
        })}
      </pre>
    </div>
  );
}

export default function About({ tx, appsCount, webCount }) {
  return (
    <section className="sec sec-about" id="about">
      <Balls
        items={[
          { x: 88, y: 6, size: 'clamp(160px, 22vw, 340px)', color: 'rgba(36,20,232,.35)', drift: 60 },
          { x: 6, y: 70, size: 'clamp(18px, 2.4vw, 34px)', color: 'var(--yellow)', drift: 140 },
          { x: 46, y: 92, size: 'clamp(60px, 8vw, 120px)', color: 'transparent', ring: true, drift: 90 },
        ]}
      />
      <div className="container about-grid">
        <div className="about-copy">
          <SectionHeading tag={tx.tag} title={tx.title} accent={tx.accent} />
          <LitText text={tx.lit} className="about-lit" />
          <Reveal as="p" className="about-p">
            {tx.p}
          </Reveal>

          <div className="about-counters">
            {tx.counters(appsCount, webCount).map((c, i) => (
              <Reveal key={c.label} className="counter" delay={i * 120}>
                <strong>
                  <Odometer value={c.value} />
                  <em>+</em>
                </strong>
                <span>{c.label}</span>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="about-side">
          <Reveal variant="scale">
            <CodeWindow title={tx.codeTitle} />
          </Reveal>
          <div className="about-cards">
            {tx.cards.map((c, i) => (
              <Reveal key={c.title} variant="end" delay={i * 110}>
                <Tilt className="about-card" max={5}>
                  <span className="about-card-icon">
                    <Icon name={c.icon} size={22} />
                  </span>
                  <span>
                    <strong>{c.title}</strong>
                    <small>{c.text}</small>
                  </span>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
