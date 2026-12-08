import Image from 'next/image';
import Link from 'next/link';

const titles = ['The Sharks', 'The Last House', 'The Devil’s Mouth', 'In the Grey', 'The Odyssey', 'Renfield', 'The Roundup', 'The Covenant', 'Love Again', 'Luther', 'John Wick', 'The Night Agent', 'Fall', 'Fast X', 'Fubar', 'Spider-Verse', 'Avatar', 'Mad God', 'Extraction', 'Men', 'Crimes of the Future', 'Creed III', 'Super Mario Bros', 'The Gentleman Thief'];
const posters = titles.map((title, i) => ({ title, src: `/images/posters/zb-poster-${String(i + 1).padStart(2, '0')}.webp` }));
const rows = [posters.slice(0, 12), posters.slice(12)];

/**
 * Two rows of small posters drifting sideways in opposite directions (an endless loop: every row is rendered
 * twice and the copy is hidden from assistive tech). Hover pauses it; reduced motion stops it (zb.css).
 */
export default function PosterMarquee() {
  return (
    <div className="marquee" role="region" aria-label="A few of the films and series in the on-demand library">
      <div className="marquee__head">
        <p className="marquee__title"><span className="marquee__badge">VOD</span> 200,000+ films and series on demand</p>
        <Link href="/features/" className="marquee__link">See the features</Link>
      </div>
      {rows.map((row, r) => (
        <div key={r} className={`marquee__row${r ? ' marquee__row--reverse' : ''}`}>
          <ul className="marquee__track">
            {[0, 1].map((copy) =>
              row.map((p) => (
                <li key={`${copy}-${p.src}`} aria-hidden={copy ? 'true' : undefined}>
                  <Image src={p.src} alt={copy ? '' : `Poster of ${p.title}`} width={120} height={180} sizes="120px" loading="lazy" unoptimized />
                </li>
              )),
            )}
          </ul>
        </div>
      ))}
    </div>
  );
}
