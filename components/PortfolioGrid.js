import Image from 'next/image';

function StoreBadge({ href, label, icon, tone }) {
  if (!href) return null;
  return (
    <a
      className={`store-badge ${tone === 'apple' ? 'store-badge-apple' : 'store-badge-google'}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      <span className="store-badge-icon" aria-hidden="true">{icon}</span>
      <span className="store-badge-text">{label}</span>
    </a>
  );
}

const AppleIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
    <path d="M15.36 12.45c.02 2.02 1.77 2.69 1.79 2.7-.01.05-.28.96-.92 1.91-.55.82-1.13 1.63-2.03 1.65-.88.02-1.17-.52-2.18-.52-1.02 0-1.34.5-2.16.54-.86.03-1.52-.87-2.08-1.69-1.15-1.67-2.03-4.72-.85-6.79.58-1.03 1.63-1.68 2.76-1.7.86-.02 1.68.58 2.18.58.5 0 1.45-.72 2.44-.62.41.02 1.58.17 2.32 1.27-.06.03-1.38.81-1.37 2.67Zm-1.99-5.69c.46-.56.78-1.33.69-2.1-.67.03-1.49.44-1.97 1-.43.5-.81 1.28-.71 2.03.75.06 1.52-.38 1.99-.93Z" />
  </svg>
);

const GoogleIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
    <path d="M3.6 2.86 13.73 13 3.63 23.1c-.4-.2-.63-.57-.63-1.11V3.98c0-.53.21-.91.6-1.12Z" opacity=".85" />
    <path d="M16.88 16.14 6.24 22.3 14.56 14l2.32 2.14Z" opacity=".7" />
    <path d="M16.93 7.81 14.56 10 6.2 1.69l10.73 6.12Z" />
    <path d="m21 11.98-4.07 2.35L14.1 11.7l2.83-2.62L21 11.41c.67.39.67 1.18 0 1.57Z" opacity=".9" />
  </svg>
);

export default function PortfolioGrid({
  items = [],
  lang = 'ar',
  visitLabel = 'زيارة المشروع',
  emptyTitle,
  emptyText,
}) {
  if (!items.length) {
    return (
      <div className="empty-state">
        <span className="eyebrow">{lang === 'ar' ? 'معرض الأعمال' : 'Portfolio'}</span>
        <h3>{emptyTitle || (lang === 'ar' ? 'لم تتم إضافة أعمال بعد' : 'No projects added yet')}</h3>
        <p>{emptyText || (lang === 'ar' ? 'أضف مشروعاً يدوياً من ملف البيانات.' : 'Add a project manually from the data file.')}</p>
      </div>
    );
  }

  return (
    <div className="portfolio-grid">
      {items.map((item) => (
        <article className="project-card" key={item.id}>
          <div className="project-media">
            <Image
              src={item.image_url}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              style={{ objectFit: 'cover' }}
            />
          </div>

          <div className="project-copy">
            <div className="project-meta">
              <span>{item.project_type}</span>
              <span>{item.delivery_mode}</span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.short_description}</p>

            <div className="tag-row">
              {item.tech_stack
                ?.split(',')
                .map((t) => t.trim())
                .filter(Boolean)
                .map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
            </div>

            <div className="store-links">
              {item.project_url && (
                <a
                  className="inline-link"
                  href={item.project_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {visitLabel}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 9.5 9.5 2.5M9.5 2.5H4.5M9.5 2.5v5" />
                  </svg>
                </a>
              )}

              <StoreBadge
                href={item.app_store_url}
                label="App Store"
                tone="apple"
                icon={AppleIcon}
              />

              <StoreBadge
                href={item.google_play_url}
                label="Google Play"
                tone="google"
                icon={GoogleIcon}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
