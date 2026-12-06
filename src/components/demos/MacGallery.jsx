import { useState } from 'react';
import useSiteTheme from '../../hooks/useSiteTheme';
import './Frames.css';
import './MacGallery.css';

/*
 * A Mac app window that shows the app's real screens, in the site's own theme (dark or light),
 * with the app's sections listed beside it like PhoneGallery. A section with several screens
 * gets tabs under the window. An optional film comes first; it loads only when chosen.
 * Screens load as they come near: the ones shown so far and the section's next screen.
 *
 * sections: [{ label, shots: [{ label, src, alt, caption }] }], where src is a file name under
 * `${base}${theme}/` (a .webp). film: { label, caption, src, poster, alt }.
 */
const MacGallery = ({ title, base, sections, film, note }) => {
    const theme = useSiteTheme();
    const items = film ? [{ label: film.label, film: true, shots: [{ label: film.label, caption: film.caption }] }, ...sections] : sections;
    const [at, setAt] = useState({ s: 0, k: 0 });
    const [seen, setSeen] = useState(() => new Set(['0:0']));
    const section = items[at.s];
    const shot = section.shots[at.k];

    const show = (s, k) => {
        setAt({ s, k });
        setSeen((v) => new Set(v).add(`${s}:${k}`));
    };
    const near = (s, k) => seen.has(`${s}:${k}`) || (s === at.s && Math.abs(k - at.k) <= 1);
    const src = (name) => `${base}${theme}/${name}.webp`;

    return (
        <div className="mgal">
            <div className="bframe mframe">
                <div className="bframe-bar">
                    <span className="bframe-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span className="mframe-title">{title}</span>
                </div>
                <div className="mframe-view">
                    {items.map((sec, s) =>
                        sec.film
                            ? null
                            : sec.shots.map((sh, k) =>
                                  near(s, k) ? (
                                      <img
                                          key={sh.src}
                                          src={src(sh.src)}
                                          alt={sh.alt}
                                          className={s === at.s && k === at.k ? 'on' : ''}
                                          aria-hidden={!(s === at.s && k === at.k)}
                                          draggable="false"
                                      />
                                  ) : null,
                              ),
                    )}
                    {section.film && (
                        <video className="on" src={film.src} poster={film.poster} controls playsInline aria-label={film.alt} />
                    )}
                </div>
                {section.shots.length > 1 && (
                    <div className="bframe-tabs segmented mframe-tabs" role="tablist" aria-label={`${section.label} screens`}>
                        {section.shots.map((sh, k) => (
                            <button key={sh.label} role="tab" aria-selected={k === at.k} onClick={() => show(at.s, k)}>{sh.label}</button>
                        ))}
                    </div>
                )}
            </div>

            <div className="pgal-side mgal-side">
                <div className="pgal-list" role="tablist" aria-label="Sections" aria-orientation="vertical">
                    {items.map((sec, s) => (
                        <button key={sec.label} role="tab" aria-selected={s === at.s} onClick={() => show(s, 0)} className="pgal-item mgal-item">
                            <strong>{sec.label}</strong>
                            <span>{s === at.s ? shot.caption : sec.shots[0].caption}</span>
                        </button>
                    ))}
                </div>
                {note && <p className="pgal-note">{note}</p>}
            </div>
        </div>
    );
};

export default MacGallery;
