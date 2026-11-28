'use client';

import Icon from '@/components/Icon';
import Reveal from '@/components/motion/Reveal';
import { Balls, Tilt } from '@/components/motion/primitives';
import SectionHeading from './SectionHeading';

export default function Services({ tx }) {
  return (
    <section className="sec sec-services" id="services">
      <div className="sec-grid-bg" aria-hidden="true" />
      <Balls
        items={[
          { x: -6, y: 18, size: 'clamp(200px, 26vw, 420px)', color: 'rgba(36,20,232,.28)', drift: 50 },
          { x: 92, y: 60, size: 'clamp(20px, 2.6vw, 40px)', color: 'var(--yellow)', drift: 160 },
        ]}
      />
      <div className="container">
        <SectionHeading tag={tx.tag} title={tx.title} accent={tx.accent} sub={tx.sub} center />
        <div className="svc-grid">
          {tx.items.map((s, i) => (
            <Reveal key={s.title} variant={i % 3 === 1 ? 'up' : 'scale'} delay={(i % 3) * 120}>
              <Tilt as="article" className="svc" max={8}>
                <span className="svc-fill" aria-hidden="true" />
                <span className="svc-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="svc-icon">
                  <Icon name={s.icon} size={26} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="svc-foot">
                  <div className="svc-tags">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <span className="svc-arrow" aria-hidden="true">
                    <Icon name="arrowUpRight" size={18} />
                  </span>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
