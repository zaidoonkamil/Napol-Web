'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import Icon from '@/components/Icon';
import Reveal from '@/components/motion/Reveal';
import { BrowserFrame, Phone, PhoneFan, PhoneShot, ProjectLinks, SCREENS, hostOf } from '@/components/frames';
import { FEATURED } from '@/data/content';
import SectionHeading from './SectionHeading';

function Visual({ f, item, sizes }) {
  if (f.phones) return <PhoneFan shots={f.phones} alt={f.title} />;
  if (f.phoneImg) return <PhoneShot src={f.phoneImg} alt={f.title} />;
  if (f.screen) {
    const Screen = SCREENS[f.screen];
    return (
      <Phone>
        <Screen />
      </Phone>
    );
  }
  return <BrowserFrame url={hostOf(item)} src={item.image_url} alt={f.title} sizes={sizes} />;
}

/* Portfolio item + any extra store links (linkIds) + inline links */
function itemFor(f, byId) {
  const base = f.itemId ? byId[f.itemId] : null;
  if (!base && !f.links) return null;
  const merged = { title: f.title, ...(base || {}) };
  for (const id of f.linkIds || []) {
    const extra = byId[id];
    if (!extra) continue;
    merged.app_store_url = merged.app_store_url || extra.app_store_url;
    merged.google_play_url = merged.google_play_url || extra.google_play_url;
  }
  return { ...merged, ...(f.links || {}) };
}

export default function Showcase({ tx, byId }) {
  const list = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 0.6', 'end 0.6'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const tilt = useTransform(progress, [0, 0.5, 1], [-10, 8, -8]);
  const rotZ = useTransform(tilt, (v) => v * 0.2);
  const float = useTransform(progress, [0, 1], [30, -30]);

  useEffect(() => {
    const items = list.current?.querySelectorAll('[data-feature]');
    if (!items) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number(e.target.dataset.feature));
      },
      { rootMargin: '-48% 0px -48% 0px' }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const st = FEATURED[active].stage;
  const n = FEATURED.length;

  return (
    <section
      className="sec sec-show"
      id="featured"
      style={{ '--bg': st.bg, '--fg': st.fg, '--a': st.a, '--b': st.b }}
    >
      <div className="container">
        <SectionHeading tag={tx.tag} title={tx.title} accent={tx.accent} sub={tx.sub} tone="inherit" />

        <div ref={list} className="show-grid">
          <div className="show-list">
            <div className="show-track" aria-hidden="true">
              <motion.span style={{ scaleY: progress }} />
            </div>

            {FEATURED.map((f, i) => {
              const c = tx.items[f.key];
              const item = itemFor(f, byId);
              return (
                <div key={f.key} data-feature={i} className={`show-item ${active === i ? 'on' : ''}`}>
                  <div className="show-copy">
                    <div className="show-meta">
                      <span className="show-idx">
                        {String(i + 1).padStart(2, '0')}
                        <small> / {String(n).padStart(2, '0')}</small>
                      </span>
                      <span className="show-kind">{c.kind}</span>
                      {item && (
                        <span className="show-live">
                          <i />
                          {tx.live}
                        </span>
                      )}
                    </div>
                    <h3 className="show-title">{f.title}</h3>
                    <p className="show-text">{c.text}</p>
                    <ul className="show-feats">
                      {c.features.map((x) => (
                        <li key={x}>
                          <span>
                            <Icon name="check" size={13} stroke={2.8} />
                          </span>
                          {x}
                        </li>
                      ))}
                    </ul>
                    <ProjectLinks item={item} visitLabel={tx.visit} className="show-links" />
                  </div>

                  <Reveal variant="scale" className="show-mobile-visual">
                    <Visual f={f} item={item} sizes="92vw" />
                  </Reveal>
                </div>
              );
            })}
          </div>

          <div className="show-stage-col">
            <div className="show-stage">
              <motion.span className="stage-blob b1" style={{ y: float }} aria-hidden="true" />
              <span className="stage-blob b2" aria-hidden="true" />
              <span className="stage-ring" aria-hidden="true" />
              <motion.div className="stage-device" style={{ rotateY: tilt, rotateZ: rotZ }}>
                {FEATURED.map((f, i) => (
                  <div key={f.key} className="screen" data-on={active === i}>
                    <Visual f={f} item={itemFor(f, byId)} sizes="600px" />
                  </div>
                ))}
              </motion.div>
              <div className="stage-dots" aria-hidden="true">
                {FEATURED.map((f, i) => (
                  <i key={f.key} className={active === i ? 'on' : ''} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
