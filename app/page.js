'use client';

import { useState } from 'react';
import PortfolioGrid from '@/components/PortfolioGrid';
import { portfolioItems } from '@/data/portfolio';

/* ================================================================
   TRANSLATIONS
   ================================================================ */
const TX = {
  ar: {
    nav: {
      services: 'الخدمات',
      apps: 'التطبيقات',
      web: 'الويب',
      contact: 'تواصل',
      cta: 'ابدأ مشروعك',
    },
    hero: {
      badge: 'شريك التحول الرقمي',
      line1: 'نحوّل أفكارك',
      line2: 'إلى منتجات',
      line3: 'رقمية احترافية',
      sub: 'نابل تكنولوجي — متخصصون في بناء تطبيقات الموبايل والمواقع الإلكترونية بجودة عالمية تعكس قيمة علامتك التجارية وتحقق أهداف مشروعك.',
      cta1: 'استعرض أعمالنا',
      cta2: 'ابدأ مشروعك',
    },
    stats: [
      { value: '+25', label: 'مشروع مُطلق' },
      { value: '+12', label: 'تطبيق موبايل' },
      { value: '100%', label: 'رضا العملاء' },
    ],
    trust: [
      'تطوير iOS & Android',
      'مواقع احترافية',
      'تصميم UI/UX',
      'أنظمة Backend',
      'MVP للستارتبز',
      'تسليم متكامل أونلاين',
    ],
    services: {
      eyebrow: 'خدماتنا',
      title: 'كل ما تحتاجه للحضور الرقمي المتكامل',
      sub: 'من الفكرة إلى الإطلاق، نقدم حلولاً رقمية شاملة مصممة لتنمية مشروعك.',
      items: [
        { icon: '📱', tone: 'cyan',   title: 'تطبيقات الموبايل',       text: 'تطبيقات iOS و Android بأعلى معايير الجودة، واجهات أنيقة وتجربة استخدام استثنائية تترك انطباعاً دائماً.' },
        { icon: '🌐', tone: 'indigo', title: 'تطوير المواقع',           text: 'من صفحات التعريف إلى المنصات المتكاملة ولوحات التحكم، نبني مواقع سريعة وآمنة ومحسّنة لمحركات البحث.' },
        { icon: '🎨', tone: 'purple', title: 'تصميم UI/UX',            text: 'واجهات مدروسة وجميلة تجمع بين الجمال البصري وسهولة الاستخدام، تجعل منتجك يتميز عن المنافسين.' },
        { icon: '⚙️', tone: 'gold',   title: 'تطوير Backend والـ APIs',  text: 'بنية خلفية قوية وآمنة وقابلة للتوسع، تدعم نمو مشروعك بدون قيود وتضمن استدامة الأداء.' },
        { icon: '🚀', tone: 'green',  title: 'MVP للشركات الناشئة',     text: 'ساعدك على إطلاق نسختك الأولى بسرعة وبتكلفة منطقية للتحقق من فكرتك وجذب المستثمرين.' },
        { icon: '💡', tone: 'rose',   title: 'تحويل الأفكار لمنتجات',   text: 'لديك فكرة؟ نترجمها إلى خارطة طريق تقنية واضحة ثم ننفذها حتى تحصل على منتج يعمل وينافس.' },
      ],
    },
    process: {
      eyebrow: 'كيف نعمل',
      title: 'من الفكرة إلى المنتج في ٤ خطوات',
      steps: [
        { num: '01', title: 'الاستكشاف',  text: 'نفهم مشروعك وأهدافك وجمهورك المستهدف بعمق قبل أي سطر كود.' },
        { num: '02', title: 'التصميم',    text: 'نصمم الواجهات ونتفق على الهوية البصرية حتى تحصل على ما تتخيله.' },
        { num: '03', title: 'التطوير',    text: 'نبني المنتج بكود نظيف، تقنيات حديثة، وجودة لا تقبل المساومة.' },
        { num: '04', title: 'الإطلاق',   text: 'نطلق معك ونكون إلى جانبك بعد الإطلاق للدعم والتطوير المستمر.' },
      ],
    },
    portfolio: {
      apps: {
        eyebrow: 'مشاريع التطبيقات',
        title: 'تطبيقات موبايل نفخر بتسليمها',
        emptyTitle: 'لا توجد تطبيقات مضافة حالياً',
        emptyText: 'أضف مشروع تطبيق يدوياً من ملف البيانات وسيظهر هنا.',
      },
      web: {
        eyebrow: 'مشاريع الويب',
        title: 'مواقع ومنصات تعكس الاحترافية',
        emptyTitle: 'لا توجد مشاريع ويب مضافة حالياً',
        emptyText: 'أضف مشروع ويب يدوياً من ملف البيانات وسيظهر هنا.',
      },
      visitLabel: 'زيارة المشروع',
    },
    contact: {
      eyebrow: 'ابدأ معنا',
      title: 'جاهز لبناء مشروعك؟',
      titleAccent: 'لنبدأ معاً',
      sub: 'نعمل عبر الإنترنت مع فرق وأفراد حول العالم. أرسل لنا فكرتك وسنتحول إلى شريكك التقني الذي يبني معك من الأساس.',
      phone: '+964 771 267 1185',
      phoneLabel: 'الهاتف / واتساب',
      locationLabel: 'نعمل أونلاين في كل مكان',
    },
    footer: {
      name: 'نابل تكنولوجي',
      tagline: 'نحوّل الأفكار إلى منتجات رقمية.',
      links: [
        { label: 'الخدمات', href: '#services' },
        { label: 'التطبيقات', href: '#apps' },
        { label: 'الويب', href: '#web-projects' },
        { label: 'تواصل', href: '#contact' },
      ],
      rights: 'جميع الحقوق محفوظة',
      year: '2025',
    },
  },

  en: {
    nav: {
      services: 'Services',
      apps: 'Apps',
      web: 'Web',
      contact: 'Contact',
      cta: 'Start Your Project',
    },
    hero: {
      badge: 'Your Digital Transformation Partner',
      line1: 'We Turn Your Ideas',
      line2: 'Into Professional',
      line3: 'Digital Products',
      sub: "Napol Technology — Specialists in building world-class mobile apps and web platforms that reflect your brand's true value and achieve your project's goals.",
      cta1: 'View Our Work',
      cta2: 'Start Your Project',
    },
    stats: [
      { value: '+25', label: 'Projects Launched' },
      { value: '+12', label: 'Mobile Apps' },
      { value: '100%', label: 'Client Satisfaction' },
    ],
    trust: [
      'iOS & Android Development',
      'Professional Websites',
      'UI/UX Design',
      'Backend Systems',
      'Startup MVPs',
      'Full Online Delivery',
    ],
    services: {
      eyebrow: 'Our Services',
      title: 'Everything You Need for a Complete Digital Presence',
      sub: 'From idea to launch, we provide comprehensive digital solutions designed to grow your business.',
      items: [
        { icon: '📱', tone: 'cyan',   title: 'Mobile Applications',      text: 'iOS and Android apps with the highest quality standards, elegant interfaces, and exceptional user experiences that leave a lasting impression.' },
        { icon: '🌐', tone: 'indigo', title: 'Web Development',          text: 'From landing pages to full platforms and dashboards, we build fast, secure, SEO-optimized websites that drive results.' },
        { icon: '🎨', tone: 'purple', title: 'UI/UX Design',             text: 'Thoughtful and beautiful interfaces that balance visual appeal with usability, making your product stand out from competitors.' },
        { icon: '⚙️', tone: 'gold',   title: 'Backend & APIs',           text: 'Powerful, secure, and scalable backend architecture that supports your project\'s growth without limits.' },
        { icon: '🚀', tone: 'green',  title: 'Startup MVPs',             text: 'Launch your first version quickly at a reasonable cost to validate your idea and attract investors.' },
        { icon: '💡', tone: 'rose',   title: 'Ideas to Products',        text: 'Have an idea? We translate it into a clear technical roadmap, then execute it until you have a working, competitive product.' },
      ],
    },
    process: {
      eyebrow: 'How We Work',
      title: 'From Idea to Product in 4 Steps',
      steps: [
        { num: '01', title: 'Discovery',    text: 'We deeply understand your project, goals, and target audience before writing a single line of code.' },
        { num: '02', title: 'Design',       text: 'We craft the UI/UX and agree on the visual identity until you see exactly what you imagined.' },
        { num: '03', title: 'Development',  text: 'We build the product with clean code, modern tech, and quality that doesn\'t compromise.' },
        { num: '04', title: 'Launch',       text: 'We launch together and stay by your side after launch for ongoing support and development.' },
      ],
    },
    portfolio: {
      apps: {
        eyebrow: 'App Projects',
        title: "Mobile Apps We're Proud to Deliver",
        emptyTitle: 'No apps added yet',
        emptyText: 'Add an app project manually in the data file and it will appear here.',
      },
      web: {
        eyebrow: 'Web Projects',
        title: 'Websites & Platforms That Reflect Professionalism',
        emptyTitle: 'No web projects added yet',
        emptyText: 'Add a web project manually in the data file and it will appear here.',
      },
      visitLabel: 'Visit Project',
    },
    contact: {
      eyebrow: 'Get Started',
      title: "Ready to Build Your Project?",
      titleAccent: "Let's Start Together",
      sub: "We work online with teams and individuals worldwide. Send us your idea and we'll become your technical partner, building alongside you from the ground up.",
      phone: '+964 771 267 1185',
      phoneLabel: 'Phone / WhatsApp',
      locationLabel: 'Working online, everywhere',
    },
    footer: {
      name: 'Napol Technology',
      tagline: 'Turning ideas into digital products.',
      links: [
        { label: 'Services', href: '#services' },
        { label: 'Apps', href: '#apps' },
        { label: 'Web', href: '#web-projects' },
        { label: 'Contact', href: '#contact' },
      ],
      rights: 'All rights reserved',
      year: '2025',
    },
  },
};

/* ================================================================
   PAGE COMPONENT
   ================================================================ */
export default function HomePage() {
  const [lang, setLang] = useState('ar');
  const isAr = lang === 'ar';
  const dir  = isAr ? 'rtl' : 'ltr';
  const tx   = TX[lang];

  const appProjects = portfolioItems.filter((i) => i.category === 'app');
  const webProjects = portfolioItems.filter((i) => i.category === 'web');

  return (
    <div className="page-root" dir={dir} data-lang={lang}>
      {/* Animated background orbs */}
      <div className="page-orbs" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="page-content">
        {/* ——— NAVBAR ——— */}
        <div className="navbar-wrap">
          <nav className="navbar" role="navigation">
            {/* Brand */}
            <a className="nav-brand" href="#" aria-label="Napol Technology">
              <div className="nav-logo" aria-hidden="true">NT</div>
              <div className="nav-brand-text">
                <strong>{isAr ? 'نابل تكنولوجي' : 'Napol Technology'}</strong>
                <span>{isAr ? 'حلول رقمية متكاملة' : 'Digital Solutions'}</span>
              </div>
            </a>

            {/* Navigation Links */}
            <ul className="nav-links" role="list">
              <li><a href="#services">{tx.nav.services}</a></li>
              <li><a href="#apps">{tx.nav.apps}</a></li>
              <li><a href="#web-projects">{tx.nav.web}</a></li>
              <li><a href="#contact">{tx.nav.contact}</a></li>
            </ul>

            {/* Actions */}
            <div className="nav-actions">
              <button
                className="lang-btn"
                onClick={() => setLang(isAr ? 'en' : 'ar')}
                aria-label={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              >
                {isAr ? 'EN' : 'عربي'}
              </button>
              <a className="btn-primary" href="#contact">{tx.nav.cta}</a>
            </div>
          </nav>
        </div>

        {/* ——— HERO ——— */}
        <section className="hero" aria-label={isAr ? 'قسم الترحيب' : 'Hero section'}>
          <div className="hero-inner">

            {/* Text copy */}
            <div className="hero-copy">
              <div className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                {tx.hero.badge}
              </div>

              <h1 className="hero-title">
                {tx.hero.line1}<br />
                {tx.hero.line2}<br />
                <span className="hero-title-gradient">{tx.hero.line3}</span>
              </h1>

              <p className="hero-sub">{tx.hero.sub}</p>

              <div className="hero-actions">
                <a className="btn-primary hero-btn-main" href="#apps">
                  {tx.hero.cta1}
                </a>
                <a className="btn-secondary hero-btn-secondary" href="#contact">
                  {tx.hero.cta2}
                </a>
              </div>

              <div className="hero-stats" role="list">
                {tx.stats.map((s) => (
                  <div className="stat-item" key={s.label} role="listitem">
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual showcase — desktop only, CSS mockup screens */}
            <div className="hero-visual" aria-hidden="true">
              <div className="showcase-glow" />

              {/* Card 1 — indigo app mockup */}
              <div className="showcase-card showcase-c1">
                <div className="mock-screen mock-s1">
                  <div className="mock-glow mock-glow-1" />
                  <div className="mock-glow mock-glow-2" />
                  <div className="mock-bar">
                    <div className="mock-bar-logo">
                      <div className="mock-bar-dot" />
                      <div className="mock-bar-name" />
                    </div>
                    <div className="mock-bar-dots"><span/><span/><span/></div>
                  </div>
                  <div className="mock-content">
                    <div className="mock-line mock-line-xl" />
                    <div className="mock-line mock-line-lg" />
                    <div className="mock-line mock-line-sm" />
                  </div>
                  <div className="mock-chips">
                    <div className="mock-chip mock-chip-accent">UI/UX</div>
                    <div className="mock-chip mock-chip-accent">Mobile</div>
                    <div className="mock-chip">iOS</div>
                  </div>
                  <div className="mock-grid">
                    <div className="mock-grid-card"><div className="mock-gc-thumb"/><div className="mock-line mock-line-lg"/><div className="mock-line mock-line-sm"/></div>
                    <div className="mock-grid-card"><div className="mock-gc-thumb"/><div className="mock-line mock-line-lg"/><div className="mock-line mock-line-sm"/></div>
                  </div>
                  <div className="mock-nav">
                    <div className="mock-nav-item active"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                  </div>
                </div>
                <div className="showcase-label"><span>{isAr ? 'تطبيق موبايل' : 'Mobile App'}</span></div>
              </div>

              {/* Card 2 — teal dashboard mockup */}
              <div className="showcase-card showcase-c2">
                <div className="mock-screen mock-s2">
                  <div className="mock-glow mock-glow-4" />
                  <div className="mock-glow mock-glow-5" />
                  <div className="mock-bar">
                    <div className="mock-bar-logo">
                      <div className="mock-bar-dot" />
                      <div className="mock-bar-name" />
                    </div>
                    <div className="mock-bar-dots"><span/><span/><span/></div>
                  </div>
                  <div className="mock-content">
                    <div className="mock-line mock-line-xl" />
                    <div className="mock-line mock-line-md" />
                    <div className="mock-line mock-line-sm" />
                  </div>
                  <div className="mock-chips">
                    <div className="mock-chip mock-chip-accent">Web</div>
                    <div className="mock-chip mock-chip-accent">SaaS</div>
                    <div className="mock-chip">Dashboard</div>
                  </div>
                  <div className="mock-grid">
                    <div className="mock-grid-card"><div className="mock-gc-thumb"/><div className="mock-line mock-line-lg"/><div className="mock-line mock-line-sm"/></div>
                    <div className="mock-grid-card"><div className="mock-gc-thumb"/><div className="mock-line mock-line-lg"/><div className="mock-line mock-line-sm"/></div>
                  </div>
                  <div className="mock-nav">
                    <div className="mock-nav-item active"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                  </div>
                </div>
                <div className="showcase-label"><span>{isAr ? 'لوحة تحكم' : 'Dashboard'}</span></div>
              </div>

              {/* Card 3 — amber e-commerce mockup */}
              <div className="showcase-card showcase-c3">
                <div className="mock-screen mock-s3">
                  <div className="mock-glow mock-glow-6" />
                  <div className="mock-glow mock-glow-7" />
                  <div className="mock-bar">
                    <div className="mock-bar-logo">
                      <div className="mock-bar-dot" />
                      <div className="mock-bar-name" />
                    </div>
                    <div className="mock-bar-dots"><span/><span/><span/></div>
                  </div>
                  <div className="mock-content">
                    <div className="mock-line mock-line-xl" />
                    <div className="mock-line mock-line-lg" />
                    <div className="mock-line mock-line-sm" />
                  </div>
                  <div className="mock-chips">
                    <div className="mock-chip mock-chip-accent">MVP</div>
                    <div className="mock-chip mock-chip-accent">Startup</div>
                    <div className="mock-chip">E-com</div>
                  </div>
                  <div className="mock-grid">
                    <div className="mock-grid-card"><div className="mock-gc-thumb"/><div className="mock-line mock-line-lg"/><div className="mock-line mock-line-sm"/></div>
                    <div className="mock-grid-card"><div className="mock-gc-thumb"/><div className="mock-line mock-line-lg"/><div className="mock-line mock-line-sm"/></div>
                  </div>
                  <div className="mock-nav">
                    <div className="mock-nav-item active"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                    <div className="mock-nav-item"><div className="mock-nav-icon"/><div className="mock-nav-dot"/></div>
                  </div>
                </div>
                <div className="showcase-label"><span>{isAr ? 'موقع إلكتروني' : 'Web Platform'}</span></div>
              </div>

              {/* Floating stat badge */}
              <div className="showcase-badge">
                <div className="showcase-badge-icon">🚀</div>
                <div className="showcase-badge-info">
                  <strong>+25</strong>
                  <span>{isAr ? 'مشروع مُطلق' : 'Projects Launched'}</span>
                </div>
              </div>

              {/* Floating available badge */}
              <div className="showcase-badge2">
                <span className="showcase-badge2-dot" />
                <span>{isAr ? 'متاحون لمشاريع جديدة' : 'Available for Projects'}</span>
              </div>
            </div>

          </div>
        </section>

        {/* ——— TRUST STRIP ——— */}
        <div className="trust-strip" aria-hidden="true">
          <div className="trust-inner">
            {tx.trust.map((chip, i) => (
              <span className="trust-chip" key={i}>
                <span className="trust-chip-icon">✦</span>
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* ——— SERVICES ——— */}
        <section className="section" id="services" aria-label={tx.services.eyebrow}>
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">{tx.services.eyebrow}</span>
              <h2>{tx.services.title}</h2>
              <p>{tx.services.sub}</p>
            </div>

            <div className="services-grid">
              {tx.services.items.map((svc) => (
                <article className="service-card" key={svc.title}>
                  <div className={`service-icon ${svc.tone}`} aria-hidden="true">
                    {svc.icon}
                  </div>
                  <h3>{svc.title}</h3>
                  <p>{svc.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ——— PROCESS ——— */}
        <section className="section" id="process" aria-label={tx.process.eyebrow}>
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow">{tx.process.eyebrow}</span>
              <h2>{tx.process.title}</h2>
            </div>
            <div className="process-grid">
              {tx.process.steps.map((step) => (
                <article className="process-card" key={step.num}>
                  <div className="process-num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* ——— APPS PORTFOLIO ——— */}
        <section className="portfolio-section" id="apps" aria-label={tx.portfolio.apps.eyebrow}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{tx.portfolio.apps.eyebrow}</span>
              <h2>{tx.portfolio.apps.title}</h2>
            </div>
            <PortfolioGrid
              items={appProjects}
              lang={lang}
              visitLabel={tx.portfolio.visitLabel}
              emptyTitle={tx.portfolio.apps.emptyTitle}
              emptyText={tx.portfolio.apps.emptyText}
            />
          </div>
        </section>

        <div className="divider" />

        {/* ——— WEB PORTFOLIO ——— */}
        <section className="portfolio-section" id="web-projects" aria-label={tx.portfolio.web.eyebrow}>
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">{tx.portfolio.web.eyebrow}</span>
              <h2>{tx.portfolio.web.title}</h2>
            </div>
            <PortfolioGrid
              items={webProjects}
              lang={lang}
              visitLabel={tx.portfolio.visitLabel}
              emptyTitle={tx.portfolio.web.emptyTitle}
              emptyText={tx.portfolio.web.emptyText}
            />
          </div>
        </section>

        {/* ——— CONTACT ——— */}
        <section className="contact-section" id="contact" aria-label={tx.contact.eyebrow}>
          <div className="container">
            <div className="contact-card">
              <div className="contact-inner">
                <span className="eyebrow">{tx.contact.eyebrow}</span>
                <h2>
                  {tx.contact.title}<br />
                  <span className="hero-title-gradient">{tx.contact.titleAccent}</span>
                </h2>
                <p>{tx.contact.sub}</p>

                <div className="contact-links">
                  <a
                    className="btn-primary"
                    href={`https://wa.me/9647712671185`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ padding: '14px 32px', fontSize: '0.92rem' }}
                  >
                    <span>💬</span>
                    {isAr ? 'تواصل على واتساب' : 'WhatsApp Us'}
                  </a>

                  <a
                    className="contact-link"
                    href="tel:+9647712671185"
                  >
                    <span className="contact-link-icon">📞</span>
                    <div style={{ textAlign: isAr ? 'right' : 'left' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: '2px' }}>
                        {tx.contact.phoneLabel}
                      </div>
                      <div style={{ direction: 'ltr', fontWeight: 700 }}>
                        {tx.contact.phone}
                      </div>
                    </div>
                  </a>

                  <div className="contact-link" style={{ cursor: 'default' }}>
                    <span className="contact-link-icon">🌐</span>
                    <div style={{ textAlign: isAr ? 'right' : 'left' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginBottom: '2px' }}>
                        {isAr ? 'موقعنا' : 'Location'}
                      </div>
                      <div style={{ fontWeight: 600 }}>{tx.contact.locationLabel}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ——— FOOTER ——— */}
        <footer className="footer" role="contentinfo">
          <div className="container">
            <div className="footer-inner">
              <div className="footer-brand">
                <div className="footer-logo" aria-hidden="true">NT</div>
                <div className="footer-tagline">
                  <strong>{tx.footer.name}</strong>
                  {tx.footer.tagline}
                </div>
              </div>

              <div className="footer-right">
                <nav className="footer-links" aria-label={isAr ? 'روابط التذييل' : 'Footer links'}>
                  {tx.footer.links.map((l) => (
                    <a key={l.label} href={l.href}>{l.label}</a>
                  ))}
                </nav>
                <span className="footer-copy">
                  © {tx.footer.year} {tx.footer.name}. {tx.footer.rights}.
                </span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
