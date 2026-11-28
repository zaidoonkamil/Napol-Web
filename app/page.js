'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Icon from '@/components/Icon';
import PortfolioGrid from '@/components/PortfolioGrid';
import { KineticBand, ScrollProgress } from '@/components/motion/primitives';
import usePauseOffscreen from '@/components/motion/usePauseOffscreen';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Showcase from '@/components/sections/Showcase';
import Stack from '@/components/sections/Stack';
import Process from '@/components/sections/Process';
import Contact from '@/components/sections/Contact';
import SectionHeading from '@/components/sections/SectionHeading';
import { TX, MARQUEE } from '@/data/content';
import { portfolioItems } from '@/data/portfolio';
import { profile, whatsappLink } from '@/data/profile';

export default function HomePage() {
  const [lang, setLang] = useState('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isAr = lang === 'ar';
  const tx = TX[lang];
  const name = profile.name[lang];

  const appsCount = portfolioItems.filter((i) => i.category === 'app').length;
  const webCount = portfolioItems.filter((i) => i.category === 'web').length;
  const byId = Object.fromEntries(portfolioItems.map((i) => [i.id, i]));

  // Restore saved language
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('lang');
      if (saved === 'en' || saved === 'ar') setLang(saved);
    } catch {}
  }, []);

  // Sync <html> lang/dir
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('lang', lang);
    } catch {}
  }, [lang, isAr]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  usePauseOffscreen();

  const wa = whatsappLink(tx.hero.waMsg);
  const year = new Date().getFullYear();

  return (
    <div className="site" dir={isAr ? 'rtl' : 'ltr'} data-lang={lang}>
      <ScrollProgress />
      {/* ——— NAVBAR ——— */}
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <nav className="nav" aria-label={isAr ? 'التنقل الرئيسي' : 'Main navigation'}>
          <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark" aria-hidden="true">
              <Image src={profile.avatar} alt="" width={40} height={40} />
            </span>
            <span className="brand-text">
              <strong>
                {name.first} <em>{name.last}</em>
              </strong>
              <span>Full-Stack & Flutter</span>
            </span>
          </a>

          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {tx.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setMenuOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
            <li className="nav-links-cta">
              <a className="btn btn-yellow" href={wa} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" size={18} />
                {tx.navCta}
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="lang-btn" onClick={() => setLang(isAr ? 'en' : 'ar')} aria-label={tx.langAria}>
              <Icon name="globe" size={16} />
              {tx.langBtn}
            </button>
            <a className="btn btn-yellow nav-cta" href={wa} target="_blank" rel="noreferrer">
              {tx.navCta}
            </a>
            <button
              className="menu-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* ——— HERO ——— */}
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-ghost">{profile.ghostName}</div>
            <div className="hero-grid" />
            <div className="hero-glow g1" />
            <div className="hero-glow g2" />
          </div>

          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="pill pill-yellow hero-pill">
                <span className="live-dot" aria-hidden="true" />
                {tx.hero.pill}
              </span>

              <h1 className="hero-name">
                <span className="hero-first">{name.first}</span>{' '}
                <span className="hero-last">{name.last}</span>
              </h1>
              <p className="hero-role">{tx.hero.role}</p>
              <p className="hero-sub">{tx.hero.sub}</p>

              <div className="hero-actions">
                <a className="btn btn-yellow btn-lg" href={wa} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={20} />
                  {tx.hero.cta1}
                </a>
                <a className="btn btn-ghost btn-lg" href="#work">
                  {tx.hero.cta2}
                  <Icon name="arrow" size={18} className="flip-rtl" />
                </a>
              </div>

              <ul className="hero-tech" aria-label="Tech stack">
                {['Flutter', 'Node.js', 'React', 'MySQL'].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="hero-visual">
              <div className="portrait">
                <div className="portrait-ring pr1" aria-hidden="true" />
                <div className="portrait-ring pr2" aria-hidden="true" />
                <div className="portrait-ring pr3" aria-hidden="true" />
                <div className="portrait-img">
                  <Image
                    src={profile.avatar}
                    alt={isAr ? 'زيدون الزبيدي' : 'Zaidoon Al-Zubaidi'}
                    fill
                    priority
                    sizes="(max-width: 900px) 78vw, 460px"
                  />
                </div>

                <div className="float-card fc-1">
                  <span className="fc-icon">
                    <Icon name="phone" size={18} />
                  </span>
                  <span>
                    <strong>{tx.hero.badgeTitle}</strong>
                    <small>{tx.hero.badgeText}</small>
                  </span>
                </div>
                <div className="float-card fc-2">
                  <span className="live-dot green" aria-hidden="true" />
                  <span>
                    <strong>{tx.hero.openTitle}</strong>
                    <small>{tx.hero.openText}</small>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="hero-stats">
              {tx.stats(appsCount, webCount).map((s) => (
                <div className="stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ——— MARQUEE (two rows) ——— */}
        <div className="marquee2" aria-hidden="true">
          <div className="mq-row mq-yellow">
            <div className="mq-track">
              {[...MARQUEE, ...MARQUEE].map((m, i) => (
                <span key={i} className="mq-item">
                  {m}
                  <Icon name="sparkle" size={14} />
                </span>
              ))}
            </div>
          </div>
          <div className="mq-row mq-blue">
            <div className="mq-track mq-back">
              {[...MARQUEE, ...MARQUEE].reverse().map((m, i) => (
                <span key={i} className="mq-item">
                  {m}
                  <Icon name="sparkle" size={14} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <About tx={tx.about} appsCount={appsCount} webCount={webCount} />
        <Services tx={tx.services} />
        <KineticBand lines={tx.band1} />
        <Showcase tx={tx.featured} byId={byId} />
        <Stack tx={tx.stack} />

        <section className="sec sec-work" id="work">
          <div className="container">
            <SectionHeading tag={tx.work.tag} title={tx.work.title} accent={tx.work.accent} sub={tx.work.sub} />
            <PortfolioGrid items={portfolioItems} isAr={isAr} t={tx.work.t} />
          </div>
        </section>

        <Process tx={tx.process} isAr={isAr} />
        <KineticBand lines={tx.band2} />
        <Contact tx={tx.contact} wa={wa} />
      </main>

      {/* ——— FOOTER ——— */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              <Image src={profile.avatar} alt="" width={44} height={44} />
            </span>
            <div>
              <strong>
                {name.first} <em>{name.last}</em>
              </strong>
              <span>{tx.footer.tagline}</span>
            </div>
          </div>

          <div className="footer-social">
            <a href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" size={20} />
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" size={20} />
              </a>
            )}
            {profile.email && (
              <a href={`mailto:${profile.email}`} aria-label="Email">
                <Icon name="mail" size={20} />
              </a>
            )}
            <a href="#top" aria-label={tx.footer.top}>
              <Icon name="arrow" size={20} className="rot-up" />
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span suppressHydrationWarning>
            © {year} {name.first} {name.last}. {tx.footer.rights}.
          </span>
          <span className="footer-ghost" aria-hidden="true">
            ZA
          </span>
        </div>
      </footer>
    </div>
  );
}
