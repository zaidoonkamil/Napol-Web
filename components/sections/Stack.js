'use client';

import Image from 'next/image';
import Reveal from '@/components/motion/Reveal';
import { Tilt } from '@/components/motion/primitives';
import { ORBIT } from '@/data/content';
import { profile } from '@/data/profile';
import SectionHeading from './SectionHeading';

export default function Stack({ tx }) {
  return (
    <section className="sec sec-stack" id="stack">
      <div className="container stack-grid">
        <div>
          <SectionHeading tag={tx.tag} title={tx.title} accent={tx.accent} sub={tx.sub} />
          <div className="stack-groups">
            {tx.groups.map((g, i) => (
              <Reveal key={g.label} delay={i * 100}>
                <Tilt className="stack-group" max={6}>
                  <span className="stack-label">{g.label}</span>
                  <div className="stack-items">
                    {g.items.map((it) => (
                      <span key={it}>{it}</span>
                    ))}
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal variant="scale" className="orbit-wrap">
          <div className="orbit" aria-hidden="true">
            {ORBIT.map((ring, ri) => (
              <div key={ri} className={`orbit-ring or-${ri}`}>
                {ring.map((t, i) => (
                  <span key={t} className="orbit-slot" style={{ '--a': `${(360 / ring.length) * i + ri * 25}deg` }}>
                    <span className="orbit-holder">
                      <b className="orbit-item">{t}</b>
                    </span>
                  </span>
                ))}
              </div>
            ))}
            <div className="orbit-core">
              <Image src={profile.avatar} alt="" fill sizes="160px" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
