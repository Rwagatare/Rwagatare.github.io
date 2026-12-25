import { useState } from 'react';
import { experience, education, skills } from '../data/profile';
import useScrollReveal from '../hooks/useScrollReveal';
import Eyebrow from './Eyebrow';
import { ArrowUpRight } from './Icons';
import StopLine from './StopLine';
import { CampusMark, DayMark, RivetMark, SchoolMark } from './ProjectMarks';
import './Experience.css';
import './ExperienceLine.css';

// Through time, left to right, ending at now. The copy lists the newest first (data/profile.js).
const line = {
    Rivetfields: { id: 'job-rivetfields', name: 'Rivetfields', Mark: RivetMark, now: true },
    'MIT RAISE / Day of AI': { id: 'job-raise', name: 'MIT RAISE / Day of AI', Mark: DayMark },
    'Center for Applied Technology Lab (CATLAB)': { id: 'job-catlab', name: 'CATLAB, Westmont', Mark: CampusMark },
};
const jobs = experience.map((job) => ({ ...job, id: line[job.org].id })).reverse();
const school = { id: 'school', name: education.school, meta: education.period, Mark: SchoolMark };
const stops = [school, ...jobs.map((job) => ({ ...line[job.org], meta: job.period }))];

const Experience = () => {
    const revealRef = useScrollReveal();
    const [chosen, setChosen] = useState(stops.at(-1).id);

    return (
        <section id="experience" className="section">
            <div className="container reveal" ref={revealRef}>
                <header className="section-head">
                    <Eyebrow>Experience</Eyebrow>
                    <h2 className="section-title">
                        Production systems, real users, small teams.
                    </h2>
                </header>

                <StopLine label="Education and jobs" stops={stops} chosen={chosen} onChoose={setChosen} panel="xp-stage" />

                {/* Every card keeps its place, so the page under it never jumps as another is chosen. */}
                <div id="xp-stage" className="xp-stage">
                    <article role="tabpanel" aria-labelledby={`stop-${school.id}`} className={`sl-card xp-card ${school.id === chosen ? 'is-on' : ''}`}>
                        <div className="sl-about xp-about">
                            <span className="work-kicker">Education · {education.place}</span>
                            <h3 className="sl-title">{education.school}</h3>
                            <p className="sl-sub xp-org">{education.degree}</p>
                            <p className="sl-text">{education.period}</p>
                            <div className="sl-foot xp-foot">
                                <div className="xp-tags">
                                    {education.coursework.map((c) => <span key={c} className="chip">{c}</span>)}
                                </div>
                            </div>
                        </div>
                        <ul className="xp-honors">
                            {education.honors.map((h) => <li key={h}>{h}</li>)}
                        </ul>
                    </article>
                    {jobs.map((job) => (
                        <article key={job.id} role="tabpanel" aria-labelledby={`stop-${job.id}`} className={`sl-card xp-card ${job.id === chosen ? 'is-on' : ''}`}>
                            <div className="sl-about xp-about">
                                <span className="work-kicker">{job.place}</span>
                                <h3 className="sl-title">{job.role}</h3>
                                <p className="sl-sub xp-org">
                                    {job.href ? (
                                        <a href={job.href} target="_blank" rel="noopener noreferrer">
                                            {job.org} <ArrowUpRight size={11} />
                                        </a>
                                    ) : job.org}
                                </p>
                                <p className="sl-text">{job.summary}</p>
                                <div className="sl-foot xp-foot">
                                    <div className="xp-tags">
                                        {job.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                                    </div>
                                    {job.see && (
                                        <div className="xp-see">
                                            {job.see.map((l) => (
                                                <a key={l.href + l.label} href={l.href} className="link-more">{l.label}</a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <ul className="xp-points">
                                {job.points.map((p) => <li key={p}>{p}</li>)}
                            </ul>
                        </article>
                    ))}
                </div>

                <div className="xp-tools">
                    <span className="xp-tile-kicker">Toolbox</span>
                    <dl>
                        {skills.map((s) => (
                            <div key={s.group}>
                                <dt>{s.group}</dt>
                                <dd>{s.items.join('\u00a0· ')}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
};

export default Experience;
