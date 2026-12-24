import { useState } from 'react';
import { profile } from '../data/profile';

// The person in the middle and the work on lines around them, as Guild Lab's Today draws a team.
// Coordinates are the drawing's own (440 × 400); the cell scales it.
const W = 440;
const H = 400;
const MID = { x: 220, y: 200, half: 82 };
const HALF = 27;

const Bridge = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11.6a7.6 7.6 0 0 1-11 6.8L4.4 20l1.5-4.4A7.6 7.6 0 1 1 20 11.6Z" /><path d="M9.2 11.6h.01M12.4 11.6h.01M15.6 11.6h.01" strokeWidth="2" /></svg>
);
const Teachable = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="7" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><path d="m6.8 8.2 3.4 2.6M6.8 15.8l3.4-2.6M14 12h3" /></svg>
);
const Mirror = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="5.5" r="2" /><circle cx="16.5" cy="12" r="2" /><circle cx="8" cy="18.5" r="2" /><path d="M9 5.8c4 .4 6.4 1.6 7.2 4.2M15.6 13.8c-1 2.6-2.8 4-5.6 4.6" /></svg>
);
// Guild Lab's own mark: asleep, and awake under the pointer.
const Guild = () => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M52 32 A20 20 0 1 1 46.14 17.86" strokeWidth="6" /><path d="M39.5 32 H52" strokeWidth="5.6" />
        <path className="sc-asleep" d="M21.5 32 H27.5 M36.5 32 H39.5" strokeWidth="5.6" />
        <g className="sc-awake"><circle cx="24.5" cy="32" r="4.4" fill="currentColor" stroke="none" /><circle cx="39.5" cy="32" r="4.4" fill="currentColor" stroke="none" /><path d="M28.6 40.2 Q32 43.6 35.4 40.2" strokeWidth="2.4" /></g>
    </svg>
);
const Rivet = () => (
    <svg viewBox="0 0 32 40" fill="currentColor"><path d="M4 4h16a8 8 0 0 1 8 8v4H16a4 4 0 0 0-4 4v16H4z" /><path d="M16 20h12v16H16z" opacity=".45" /></svg>
);

// `now`: what is being built today; its line is lit.
const nodes = [
    { id: 'bridge', name: 'WhatsApp Bridge', says: 'AI tutors on the app teachers already have', x: 50, y: 104, Icon: Bridge },
    { id: 'teachable', name: 'Teachable Machine', says: 'Train a model offline, in the browser', x: 50, y: 280, Icon: Teachable },
    { id: 'rivetfields', name: 'Rivetfields', says: 'Now building · Co-founder', x: 390, y: 52, Icon: Rivet, now: true, href: profile.now.href },
    { id: 'guild', name: 'Guild Lab', says: 'Now building · A team of AI workers', x: 390, y: 186, Icon: Guild, now: true },
    { id: 'mirrorme', name: 'MirrorMe', says: 'A planner whose AI stays on your laptop', x: 390, y: 320, Icon: Mirror },
];

/** From the portrait's edge to the node's, in one calm curve. */
const wire = ({ x, y }) => {
    const left = x < MID.x;
    const from = left ? MID.x - MID.half : MID.x + MID.half;
    const to = left ? x + HALF : x - HALF;
    const y0 = MID.y + (y - MID.y) * 0.42;
    const bend = (from + to) / 2;
    return `M${from} ${y0} C${bend} ${y0} ${bend} ${y} ${to} ${y}`;
};
const pct = (v, of) => `${(v / of) * 100}%`;

const Scene = () => {
    const [on, setOn] = useState(null);
    const shown = nodes.find((n) => n.id === on);

    return (
        <figure className="hero-portrait sc">
            <span className="hero-imigongo" aria-hidden="true" />
            <div className="sc-stage">
                <svg className="sc-wires" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                    {nodes.map((n) => (
                        <g key={n.id} className={`${n.now ? 'is-now' : ''} ${on === n.id ? 'is-on' : ''}`}>
                            <path pathLength="1" className="sc-wire" d={wire(n)} />
                            <path pathLength="1" className="sc-light" d={wire(n)} />
                        </g>
                    ))}
                </svg>
                <img
                    src={profile.photo}
                    srcSet={profile.photoSrcSet}
                    sizes="180px"
                    alt="Portrait of Livingstone Rwagatare"
                    width="360"
                    height="360"
                    fetchPriority="high"
                />
                <ul>
                    {nodes.map((n, i) => {
                        const Mark = n.Icon;
                        return (
                            <li key={n.id} style={{ left: pct(n.x, W), top: pct(n.y, H), '--i': i }}>
                                <a
                                    className={`sc-node ${n.now ? 'is-now' : ''}`}
                                    href={n.href ?? `#project-${n.id}`}
                                    {...(n.href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                    onPointerEnter={() => setOn(n.id)}
                                    onPointerLeave={() => setOn(null)}
                                    onFocus={() => setOn(n.id)}
                                    onBlur={() => setOn(null)}
                                >
                                    <span className="sc-mark" aria-hidden="true"><Mark /></span>
                                    <span className="sc-name">{n.name}</span>
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </div>
            <figcaption>
                {shown ? <span key={shown.id} className="sc-says">{shown.says}</span> : (
                    <>
                        <span>Kigali</span>
                        <span aria-hidden="true">→</span>
                        <span>Santa Barbara</span>
                        <span aria-hidden="true">→</span>
                        <span>Boston</span>
                    </>
                )}
            </figcaption>
        </figure>
    );
};

export default Scene;
