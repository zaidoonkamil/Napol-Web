'use client';

import Icon from '@/components/Icon';
import Reveal from '@/components/motion/Reveal';
import { Balls, Magnetic, SplitWords } from '@/components/motion/primitives';
import { profile } from '@/data/profile';

export default function Contact({ tx, wa }) {
  return (
    <section className="sec sec-contact" id="contact">
      <div className="container">
        <Reveal variant="scale" className="cta2">
          <div className="cta2-bg" aria-hidden="true">
            <Balls
              items={[
                { x: 78, y: -30, size: 'clamp(220px, 30vw, 440px)', color: 'rgba(253,215,2,.14)', drift: 50 },
                { x: 46, y: 84, size: 'clamp(16px, 2vw, 30px)', color: 'var(--yellow)', drift: 90 },
                { x: 40, y: 8, size: 'clamp(50px, 6vw, 90px)', color: 'transparent', ring: true, drift: 70 },
              ]}
            />
            <div className="cta2-ghost">LET&apos;S BUILD</div>
          </div>

          <div className="cta2-copy">
            <span className="pill pill-yellow">
              <span className="live-dot" aria-hidden="true" />
              {tx.eyebrow}
            </span>
            <Reveal variant="words" as="h2">
              <SplitWords text={tx.title[0]} />
              <br />
              <span className="hl">
                <SplitWords text={tx.title[1]} start={tx.title[0].split(' ').length} />
              </span>
            </Reveal>
            <p>{tx.sub}</p>
            <ul className="cta-list">
              {tx.checklist.map((c, i) => (
                <Reveal as="li" key={c} variant="scale" delay={300 + i * 120}>
                  <span>
                    <Icon name="check" size={14} stroke={2.6} />
                  </span>
                  {c}
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="cta2-side">
            <a className="ring-badge" href={wa} target="_blank" rel="noreferrer" aria-label={tx.whatsapp}>
              <svg viewBox="0 0 200 200" className="ring-text" direction="ltr" aria-hidden="true">
                <defs>
                  <path id="ring-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text>
                  <textPath href="#ring-path" textLength="488" lengthAdjust="spacing">
                    {tx.ring}
                  </textPath>
                </text>
              </svg>
              <span className="ring-core">
                <Icon name="whatsapp" size={34} />
              </span>
            </a>

            <div className="cta2-actions">
              <Magnetic className="mag-block">
                <a className="btn btn-yellow btn-lg btn-block" href={wa} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={20} />
                  {tx.whatsapp}
                </a>
              </Magnetic>
              {profile.linkedin && (
                <Magnetic className="mag-block">
                  <a className="btn btn-white btn-lg btn-block" href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Icon name="linkedin" size={20} />
                    {tx.linkedin}
                  </a>
                </Magnetic>
              )}
              <a className="contact-row" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                <span className="contact-row-icon">
                  <Icon name="call" size={18} />
                </span>
                <span>
                  <small>{tx.phoneLabel}</small>
                  <strong dir="ltr">{profile.phone}</strong>
                </span>
              </a>
              {profile.email && (
                <a className="contact-row" href={`mailto:${profile.email}`}>
                  <span className="contact-row-icon">
                    <Icon name="mail" size={18} />
                  </span>
                  <span>
                    <small>{tx.emailLabel}</small>
                    <strong dir="ltr">{profile.email}</strong>
                  </span>
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
