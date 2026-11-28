'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import Icon from '@/components/Icon';
import { ProjectLinks, hostOf } from '@/components/frames';
import { Tilt } from '@/components/motion/primitives';

const ease = [0.22, 1, 0.36, 1];

function textOf(item, isAr) {
  return {
    type: isAr ? item.project_type : item.type_en || item.project_type,
    desc: isAr ? item.short_description : item.description_en || item.short_description,
  };
}

function Card({ item, index, isAr, t, onOpen }) {
  const { type, desc } = textOf(item, isAr);
  const isApp = item.category === 'app';
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
      transition={{ duration: 0.6, ease, delay: Math.min(index, 8) * 0.05 }}
    >
      <Tilt
        as="article"
        className="wcard"
        max={6}
        role="button"
        tabIndex={0}
        aria-label={`${t.details}: ${item.title}`}
        onClick={() => onOpen(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(item.id);
          }
        }}
      >
        <motion.div layoutId={`media-${item.id}`} className="wcard-media">
          <div className="wcard-bar">
            <span className="bframe-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="wcard-host">{hostOf(item)}</span>
          </div>
          <div className="wcard-img">
            <Image src={item.image_url} alt={item.title} fill sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 380px" />
            <span className="wcard-hover" aria-hidden="true">
              <span>
                <Icon name="eye" size={18} />
                {t.details}
              </span>
            </span>
          </div>
          <span className={`wcard-kind ${isApp ? 'is-app' : 'is-web'}`}>
            <Icon name={isApp ? 'phone' : 'web'} size={13} />
            {isApp ? t.app : t.web}
          </span>
        </motion.div>

        <div className="wcard-body">
          <div className="wcard-meta">
            <span>{type}</span>
            <i aria-hidden="true" />
            <span>{item.delivery_mode}</span>
          </div>
          <h3>
            <bdi>{item.title}</bdi>
          </h3>
          <p>{desc}</p>
          <ProjectLinks item={item} visitLabel={t.visit} className="wcard-links" />
        </div>
      </Tilt>
    </motion.div>
  );
}

function Lightbox({ items, openId, setOpenId, isAr, t }) {
  const idx = items.findIndex((i) => i.id === openId);
  const item = items[idx];

  const go = useCallback(
    (d) => {
      if (idx < 0) return;
      setOpenId(items[(idx + d + items.length) % items.length].id);
    },
    [idx, items, setOpenId]
  );

  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenId(null);
      const fwd = isAr ? 'ArrowLeft' : 'ArrowRight';
      const back = isAr ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === fwd) go(1);
      if (e.key === back) go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, go, isAr, setOpenId]);

  const info = item ? textOf(item, isAr) : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="lb"
          className="lb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setOpenId(null)}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <div className="lb-panel" onClick={(e) => e.stopPropagation()}>
            <motion.div layoutId={`media-${item.id}`} className="lb-media" transition={{ duration: 0.55, ease }}>
              <div className="wcard-bar">
                <span className="bframe-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="wcard-host">{hostOf(item)}</span>
              </div>
              <div className="lb-img">
                <Image src={item.image_url} alt={item.title} fill sizes="(max-width: 900px) 94vw, 760px" />
              </div>
            </motion.div>

            <motion.div
              key={item.id}
              className="lb-info"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.15 }}
            >
              <div className="lb-top">
                <span className="lb-count" dir="ltr">
                  {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
                <button className="lb-close" onClick={() => setOpenId(null)} aria-label={t.close}>
                  <Icon name="close" size={20} />
                </button>
              </div>
              <span className={`wcard-kind static ${item.category === 'app' ? 'is-app' : 'is-web'}`}>
                <Icon name={item.category === 'app' ? 'phone' : 'web'} size={13} />
                {item.category === 'app' ? t.app : t.web}
              </span>
              <h3>
            <bdi>{item.title}</bdi>
          </h3>
              <div className="wcard-meta">
                <span>{info.type}</span>
                <i aria-hidden="true" />
                <span>{item.delivery_mode}</span>
              </div>
              <p>{info.desc}</p>
              {item.tech_stack && (
                <div className="lb-tags">
                  {item.tech_stack
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                </div>
              )}
              <ProjectLinks item={item} visitLabel={t.visit} className="lb-links" />
              <div className="lb-nav">
                <button onClick={() => go(-1)}>
                  <Icon name="chevron" size={20} className="flip-ltr" />
                  {t.prev}
                </button>
                <button onClick={() => go(1)}>
                  {t.next}
                  <Icon name="chevron" size={20} className="flip-rtl" />
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function PortfolioGrid({ items = [], isAr = true, t }) {
  const [filter, setFilter] = useState('all');
  const [openId, setOpenId] = useState(null);

  const counts = {
    all: items.length,
    app: items.filter((i) => i.category === 'app').length,
    web: items.filter((i) => i.category === 'web').length,
  };
  const visible = filter === 'all' ? items : items.filter((i) => i.category === filter);
  const tabs = [
    { key: 'all', label: t.all },
    { key: 'app', label: t.apps },
    { key: 'web', label: t.webs },
  ];

  return (
    <LayoutGroup>
      <div className="wtabs" role="tablist" aria-label={t.filterLabel}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            role="tab"
            aria-selected={filter === tab.key}
            className={`wtab ${filter === tab.key ? 'active' : ''}`}
            onClick={() => setFilter(tab.key)}
          >
            {filter === tab.key && (
              <motion.span layoutId="wtab-pill" className="wtab-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
            )}
            <span className="wtab-label">{tab.label}</span>
            <span className="wtab-count">{counts[tab.key]}</span>
          </button>
        ))}
      </div>

      {visible.length ? (
        <motion.div layout className="wgrid">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <Card key={item.id} item={item} index={i} isAr={isAr} t={t} onOpen={setOpenId} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="work-empty">
          <h3>{t.emptyTitle}</h3>
          <p>{t.emptyText}</p>
        </div>
      )}

      <Lightbox items={visible} openId={openId} setOpenId={setOpenId} isAr={isAr} t={t} />
    </LayoutGroup>
  );
}
