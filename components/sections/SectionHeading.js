import Reveal from '@/components/motion/Reveal';
import { SplitWords } from '@/components/motion/primitives';

/** Pill + two-tone title whose words rise in + one line of text */
export default function SectionHeading({ tag, title, accent, sub, center = false, tone = 'dark' }) {
  const n = String(title).split(' ').length;
  return (
    <Reveal variant="words" className={`sh sh-${tone} ${center ? 'center' : ''}`}>
      <span className="sh-tag">{tag}</span>
      <h2 className="sh-title">
        <SplitWords text={title} />
        <span className="sh-accent">
          <SplitWords text={accent} start={n} />
        </span>
      </h2>
      {sub && <p className="sh-sub">{sub}</p>}
    </Reveal>
  );
}
