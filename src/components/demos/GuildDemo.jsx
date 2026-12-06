import { useCallback, useEffect, useRef, useState } from 'react';
import { GUILD_STEPS as STEPS, GUILD_WINDOW as WIN } from './guildTour';
import './Frames.css';
import './GuildDemo.css';

/*
 * Guild, to try in the browser: the app's real screens (from its intro film's shoot), where each
 * step's hotspot is the real button and leads to the screen the app really shows next. Typing into
 * a field types the film's text. A "Film" tab plays the intro (loaded only when opened).
 */

const IMG = '/projects/guild/try/';
const TYPE_MS = 38;

// Window pixels → percentages of the stage, so everything scales with the window.
const pos = ({ x, y, w, h }) => ({
    left: `${(x / WIN.w) * 100}%`,
    top: `${(y / WIN.h) * 100}%`,
    width: `${(w / WIN.w) * 100}%`,
    height: `${(h / WIN.h) * 100}%`,
});
const px = (n) => `${(n / WIN.w) * 100}cqw`;

const preload = (step) => {
    if (!step) return;
    new Image().src = `${IMG}${step.win}.webp`;
    if (step.card) new Image().src = `${IMG}${step.card.src}.webp`;
};

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Typed = ({ field, text, active = false }) => (
    <span
        className={`gtry-typed ${field.lh ? 'is-multi' : ''} ${active ? 'is-typing' : ''}`}
        style={{
            ...pos(field),
            paddingLeft: px(field.padL),
            paddingTop: field.padT ? px(field.padT) : undefined,
            lineHeight: field.lh ? px(field.lh) : undefined,
        }}
        aria-hidden="true"
    >
        {text}
    </span>
);

const Tour = () => {
    const [i, setI] = useState(0);
    const [typing, setTyping] = useState(null); // characters typed so far, while a field types
    const [hint, setHint] = useState(0);
    const timer = useRef(0);
    const step = STEPS[i];

    useEffect(() => {
        preload(STEPS[i + 1]);
        preload(STEPS[i + 2]);
    }, [i]);

    useEffect(() => () => clearTimeout(timer.current), []);

    const go = useCallback((n) => {
        clearTimeout(timer.current);
        setTyping(null);
        setHint(0);
        setI(Math.max(0, Math.min(STEPS.length - 1, n)));
    }, []);

    // A step that only shows its result moves on by itself.
    useEffect(() => {
        if (!step.auto) return undefined;
        timer.current = setTimeout(() => go(i + 1), step.auto);
        return () => clearTimeout(timer.current);
    }, [step, i, go]);

    const act = () => {
        if (typing !== null) return;
        if (!step.type) return go(i + 1);
        const text = step.type.text;
        if (reduceMotion()) return go(i + 1);
        let n = 0;
        setTyping(0);
        const tick = () => {
            n += 1;
            setTyping(n);
            timer.current = n < text.length ? setTimeout(tick, TYPE_MS) : setTimeout(() => go(i + 1), 350);
        };
        timer.current = setTimeout(tick, TYPE_MS);
    };

    // A click anywhere else on the screen points at the button to press.
    const miss = () => {
        if (step.hot && typing === null) setHint((h) => h + 1);
    };

    const n = STEPS.filter((s) => !s.auto).length;
    const at = STEPS.slice(0, i + 1).filter((s) => !s.auto).length;

    return (
        <div className="gtry">
            <div className="gtry-stage" onClick={miss}>
                <img key={step.win} className="gtry-win" src={`${IMG}${step.win}.webp`} alt="" draggable="false" />
                {step.card?.scrim && <span className="gtry-scrim" aria-hidden="true" />}
                {step.card && (
                    <img
                        key={step.card.src}
                        className="gtry-card"
                        src={`${IMG}${step.card.src}.webp`}
                        alt=""
                        draggable="false"
                        style={{ ...pos(step.card), borderRadius: px(step.card.r) }}
                    />
                )}
                {step.typed?.map((f) => <Typed key={f.text} field={f} text={f.text} />)}
                {typing !== null && <Typed field={step.type} text={step.type.text.slice(0, typing)} active />}
                {step.hot && typing === null && (
                    <button
                        key={`${i}-${hint}`}
                        type="button"
                        className={`gtry-hot ${hint ? 'is-hint' : ''}`}
                        style={pos(step.hot)}
                        onClick={(e) => {
                            e.stopPropagation();
                            act();
                        }}
                        aria-label={step.label}
                    />
                )}
                {step.end && (
                    <div className="gtry-end">
                        <strong>That’s Guild.</strong>
                        <span>Your crew does the work. You make the calls.</span>
                        <span className="gtry-end-actions">
                            <button type="button" className="btn btn-secondary btn-sm" onClick={() => go(0)}>Start over</button>
                            <span className="btn btn-secondary btn-sm is-soon" aria-disabled="true">Download for Mac · Coming soon</span>
                        </span>
                    </div>
                )}
            </div>

            <div className="gtry-bar">
                <span className="gtry-count" aria-hidden="true">{at}/{n}</span>
                <p className="gtry-say" aria-live="polite">{step.say}</p>
                <span className="gtry-ctl">
                    {i > 0 && (
                        <button type="button" className="gtry-btn" onClick={() => go(0)} aria-label="Start over">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>
                        </button>
                    )}
                    {step.hot && (
                        <button type="button" className="gtry-btn gtry-next" onClick={act} disabled={typing !== null}>
                            {step.label} <span aria-hidden="true">›</span>
                        </button>
                    )}
                </span>
            </div>
        </div>
    );
};

const GuildDemo = ({ film, poster }) => {
    const [tab, setTab] = useState('try');

    return (
        <div className="bframe gframe">
            <div className="bframe-bar">
                <span className="bframe-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="gframe-title">Guild</span>
            </div>

            {tab === 'try' ? (
                <Tour />
            ) : (
                <div className="gframe-film">
                    <video src={film} poster={poster} controls playsInline preload="none" aria-label="Guild’s 99-second intro film" />
                </div>
            )}

            <div className="bframe-tabs segmented" role="tablist" aria-label="Views">
                <button role="tab" aria-selected={tab === 'try'} onClick={() => setTab('try')}>Try it</button>
                <button role="tab" aria-selected={tab === 'film'} onClick={() => setTab('film')}>Film</button>
            </div>
        </div>
    );
};

export default GuildDemo;
