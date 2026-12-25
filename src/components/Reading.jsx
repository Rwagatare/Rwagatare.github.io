import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { readings, shelfThemes } from '../data/readings';
import useAutoplay from '../hooks/useAutoplay';
import StopLine from './StopLine';
import { CompassMark, CraftMark, MindsMark, OpenBookMark, ScalesMark, SparkMark } from './ProjectMarks';
import './ReadingLine.css';

// The Reading tab, split out so the book notes (~40 KB) only load
// when someone opens the tab. Styles stay in BeyondTheCode.css.

const STATUS = { reading: 'Reading', completed: 'Read', queued: 'Up next' };

// Deterministic tint for books without a cover image.
const hueFor = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

const Cover = ({ book }) => {
    const [failed, setFailed] = useState(false);
    if (book.cover && !failed) {
        return <img src={book.cover} alt="" loading="lazy" onError={() => setFailed(true)} />;
    }
    return (
        <span className="bk-typecover" style={{ '--h': hueFor(book.title) }}>
            <strong>{book.title}</strong>
            <em>{book.author}</em>
        </span>
    );
};

const Reader = ({ book, onClose }) => {
    const closeRef = useRef(null);

    useEffect(() => {
        const prev = document.activeElement;
        closeRef.current?.focus();
        const onKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = overflow;
            prev?.focus?.();
        };
    }, [onClose]);

    const r = book.reflection;

    return createPortal(
        <div className="bk-scrim" onClick={onClose}>
            <div className="bk-sheet glass" role="dialog" aria-modal="true" aria-labelledby="bk-title" onClick={(e) => e.stopPropagation()}>
                <button ref={closeRef} className="bk-close" onClick={onClose} aria-label="Close">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
                </button>
                <div className="bk-sheet-head">
                    <div className="bk-sheet-cover"><Cover book={book} /></div>
                    <div>
                        <span className={`bk-status s-${book.status}`}>{STATUS[book.status]} · {book.year}</span>
                        <h3 id="bk-title">{book.title}</h3>
                        <p className="bk-author">{book.author}</p>
                        <p className="bk-summary">{r.summary}</p>
                        {book.link && (
                            <a className="link-more" href={book.link} target="_blank" rel="noopener noreferrer">Google Books</a>
                        )}
                    </div>
                </div>
                <div className="bk-body">
                    {r.body.map((para) => <p key={para.slice(0, 40)}>{para}</p>)}
                </div>
                {r.takeaways && (
                    <div className="bk-takeaways">
                        <h4>Takeaways</h4>
                        <ul>{r.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
};

// Each theme is a stop on the line and its books are the shelf under it. The line glows where I'm reading now.
const MARKS = {
    'AI ethics and power': ScalesMark,
    'Minds and machines': MindsMark,
    Design: CompassMark,
    'Education, culture and faith': OpenBookMark,
    Meaning: SparkMark,
    'Building and craft': CraftMark,
};
const themes = shelfThemes.map(({ theme, titles }, i) => {
    const books = titles.map((title) => readings.find((b) => b.title === title)).filter(Boolean);
    return {
        id: `theme-${i}`,
        name: theme,
        meta: `${books.length} books`,
        Mark: MARKS[theme] ?? OpenBookMark,
        now: books.some((b) => b.status === 'reading'),
        books,
    };
});

// Books in a row, so none is left alone on a second one.
const SHELF = { 1: 4, 2: 4, 3: 4, 4: 4, 6: 6 };

/** The book a theme opens on: the one being read, else one with notes. */
const firstOf = ({ books }) => books.find((b) => b.status === 'reading') ?? books.find((b) => b.reflection) ?? books[0];

const Reading = ({ held }) => {
    const [theme, setTheme] = useState(themes[0]);
    const [book, setBook] = useState(() => firstOf(themes[0]));
    const [open, setOpen] = useState(false);
    // The books on the shelf take turns until someone picks one.
    const [picked, setPicked] = useState(false);
    const { ref, moves, running, pauseOn } = useAutoplay(held || open);
    const nextBook = () => setBook((b) => theme.books[(theme.books.indexOf(b) + 1) % theme.books.length]);
    const close = useCallback(() => setOpen(false), []);
    // Every shelf's covers are fetched once Reading opens, so changing shelves shows no blanks.
    useEffect(() => {
        for (const { cover } of themes.flatMap((t) => t.books)) if (cover) new Image().src = cover;
    }, []);
    const choose = (id) => {
        const next = themes.find((t) => t.id === id);
        setTheme(next);
        setBook(firstOf(next));
    };

    return (
        <div className="bk" ref={ref} {...pauseOn}>
            <StopLine label="Reading themes" stops={themes} chosen={theme.id} onChoose={choose} panel="bk-stage" />

            <div id="bk-stage" className={`sl-card bk-card ${running ? 'is-running' : ''}`} role="tabpanel" aria-labelledby={`stop-${theme.id}`}>
                <ul className="bk-row" style={{ '--cols': SHELF[theme.books.length] ?? 5 }} aria-label={theme.name}>
                    {theme.books.map((b) => (
                        <li key={b.title}>
                            <button
                                type="button"
                                className="bk-pick"
                                aria-pressed={b === book}
                                aria-label={`${b.title} by ${b.author}, ${STATUS[b.status].toLowerCase()}`}
                                onClick={() => { setPicked(true); setBook(b); }}
                            >
                                <span className="bk-cover"><Cover book={b} /></span>
                                {b === book && moves && !picked && <i className="bk-time" onAnimationEnd={nextBook} />}
                            </button>
                        </li>
                    ))}
                </ul>

                <div key={book.title} className="sl-about bk-about sl-in" aria-live={picked ? 'polite' : 'off'}>
                    <span className={`bk-status s-${book.status}`}>{STATUS[book.status]} · {book.year}</span>
                    <h3 className="sl-title">{book.title}</h3>
                    <p className="sl-sub">{book.author}</p>
                    {book.reflection && <p className="sl-text">{book.reflection.summary}</p>}
                    <div className="sl-foot bk-ways">
                        {book.reflection && <button type="button" className="bk-open" onClick={() => setOpen(true)}>Read my notes</button>}
                        {book.link && <a className="link-more" href={book.link} target="_blank" rel="noopener noreferrer">Google Books</a>}
                    </div>
                </div>
            </div>

            {open && <Reader book={book} onClose={close} />}
        </div>
    );
};

export default Reading;
