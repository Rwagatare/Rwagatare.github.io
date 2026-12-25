import { useState } from 'react';
import { community } from '../data/profile';
import StopLine from './StopLine';
import GanzaPhotos from './GanzaPhotos';
import { CircleMark, SewingMark, VoiceMark } from './ProjectMarks';
import './CommunityLine.css';

const { featured, highlight, roles } = community;

const Leadership = () => (
    <ul className="cm-roles">
        {roles.map((r) => (
            <li key={r.org}>
                <span className="cm-kicker">{r.period}</span>
                <h3 className="sl-title">{r.role}</h3>
                <p className="sl-sub">{r.org}</p>
            </li>
        ))}
    </ul>
);

const Ganza = () => (
    <>
        <GanzaPhotos photos={featured.photos} />
        <div className="sl-about cm-about">
            <span className="cm-kicker">{featured.role} · {featured.period}</span>
            <h3 className="sl-title">{featured.title}</h3>
            <p className="sl-sub">{featured.place}</p>
            <p className="sl-text">{featured.story}</p>
        </div>
    </>
);

const Gala = () => (
    <>
        <div className="cm-figure"><strong>{highlight.value}</strong></div>
        <div className="sl-about cm-about">
            <span className="cm-kicker">{highlight.role} · {highlight.period}</span>
            <p className="cm-said">{highlight.label}</p>
        </div>
    </>
);

// In the order they began; the line glows where it is still going on.
const stops = [
    { id: 'student-leadership', name: 'Student leadership', meta: '2017 – 2024', Mark: CircleMark, Card: Leadership },
    { id: 'ganza', name: featured.title, meta: featured.period, Mark: SewingMark, Card: Ganza, now: true },
    { id: 'gala', name: 'Agahozo-Shalom gala', meta: highlight.period, Mark: VoiceMark, Card: Gala, now: true },
];

const Community = () => {
    const [chosen, setChosen] = useState('ganza');
    const { Card } = stops.find((s) => s.id === chosen);

    return (
        <div>
            <StopLine label="Community" stops={stops} chosen={chosen} onChoose={setChosen} panel="cm-stage" />
            <article id="cm-stage" className={`sl-card cm-card is-${chosen}`} role="tabpanel" aria-labelledby={`stop-${chosen}`}>
                <Card />
            </article>
        </div>
    );
};

export default Community;
