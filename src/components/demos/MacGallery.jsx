import { useState } from 'react';
import './Frames.css';
import './MacGallery.css';

/*
 * A Mac app window that flips between the app's real screens, with the list of sections beside it
 * (like PhoneGallery, for a wide window). An optional film is the list's last item; it loads only
 * when chosen. Screens load as they come near: the one shown and its neighbours.
 */
const MacGallery = ({ title, shots, film, note }) => {
    const [i, setI] = useState(0);
    const [seen, setSeen] = useState(() => new Set([0]));
    const items = film ? [...shots, { label: film.label, caption: film.caption, film: true }] : shots;
    const isFilm = Boolean(items[i].film);

    const pick = (k) => {
        setI(k);
        setSeen((s) => new Set(s).add(k));
    };
    const near = (k) => seen.has(k) || Math.abs(k - i) <= 1;

    return (
        <div className="mgal">
            <div className="bframe mframe">
                <div className="bframe-bar">
                    <span className="bframe-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span className="mframe-title">{title}</span>
                </div>
                <div className="mframe-view">
                    {shots.map((s, k) =>
                        near(k) ? (
                            <img key={s.src} src={s.src} alt={s.alt} className={k === i ? 'on' : ''} aria-hidden={k !== i} draggable="false" />
                        ) : null,
                    )}
                    {isFilm && (
                        <video className="on" src={film.src} poster={film.poster} controls playsInline autoPlay aria-label={film.alt} />
                    )}
                </div>
            </div>

            <div className="pgal-side mgal-side">
                <div className="pgal-list" role="tablist" aria-label="Screens" aria-orientation="vertical">
                    {items.map((s, k) => (
                        <button key={s.label} role="tab" aria-selected={k === i} onClick={() => pick(k)} className="pgal-item mgal-item">
                            <strong>{s.label}</strong>
                            <span>{s.caption}</span>
                        </button>
                    ))}
                </div>
                {note && <p className="pgal-note">{note}</p>}
            </div>
        </div>
    );
};

export default MacGallery;
