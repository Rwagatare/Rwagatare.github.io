import { useState } from 'react';
import { experience, education, skills } from '../data/profile';
import useScrollReveal from '../hooks/useScrollReveal';
import Eyebrow from './Eyebrow';
import useTilt from '../hooks/useTilt';
import { ArrowUpRight } from './Icons';
import StopLine from './StopLine';
import { CampusMark, DayMark, RivetMark } from './ProjectMarks';
import './Experience.css';
import './ExperienceLine.css';

// Through time, left to right, ending at now. The copy lists the newest first (data/profile.js).
const line = {
    Rivetfields: { id: 'job-rivetfields', name: 'Rivetfields', Mark: RivetMark, now: true },
    'MIT RAISE / Day of AI': { id: 'job-raise', name: 'MIT RAISE / Day of AI', Mark: DayMark },
    'Center for Applied Technology Lab (CATLAB)': { id: 'job-catlab', name: 'CATLAB, Westmont', Mark: CampusMark },
};
const jobs = experience.map((job) => ({ ...job, id: line[job.org].id })).reverse();
const stops = jobs.map((job) => ({ ...line[job.org], meta: job.period }));

const Experience = () => {
    const revealRef = useScrollReveal();
    const tilt = useTilt(1);
    const [chosen, setChosen] = useState(stops.at(-1).id);

    return (
        <section id="experience" className="section">
            <div className="container reveal" ref={revealRef}>
                <header className="section-head">
                    <Eyebrow>Experience</Eyebrow>
                    <h2 className="section-title">
                        Production systems, <span className="mark">real users, small teams.</span>
                    </h2>
                </header>

                <StopLine label="Jobs" stops={stops} chosen={chosen} onChoose={setChosen} panel="xp-stage" />

                {/* Every job keeps its place, so the page under it never jumps as another is chosen. */}
                <div id="xp-stage" className="xp-stage">
                    {jobs.map((job) => (
                        <article key={job.id} role="tabpanel" aria-labelledby={`stop-${job.id}`} className={`xp-card ${job.id === chosen ? 'is-on' : ''}`}>
                            <div className="xp-about">
                                <span className="work-kicker">{job.place}</span>
                                <h3 className="xp-role">{job.role}</h3>
                                <p className="xp-org">
                                    {job.href ? (
                                        <a href={job.href} target="_blank" rel="noopener noreferrer">
                                            {job.org} <ArrowUpRight size={11} />
                                        </a>
                                    ) : job.org}
                                </p>
                                <p className="xp-summary">{job.summary}</p>
                                <div className="xp-foot">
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

                <div className="xp-bento">
                    <article className="xp-tile xp-edu surface spotlight reveal-child" onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
                        <span className="xp-tile-kicker">Education</span>
                        <h3>{education.school}</h3>
                        <p className="xp-edu-degree">{education.degree}</p>
                        <p className="xp-edu-meta">{education.period} · {education.place}</p>
                        <div className="xp-edu-course">
                            {education.coursework.map((c) => <span key={c} className="chip">{c}</span>)}
                        </div>
                        <div className="xp-honors">
                            {education.honors.map((h) => (
                                <span key={h}>{h}</span>
                            ))}
                        </div>
                    </article>

                    <article className="xp-tile xp-skills surface spotlight reveal-child" onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
                        <span className="xp-tile-kicker">Toolbox</span>
                        <dl>
                            {skills.map((s) => (
                                <div key={s.group}>
                                    <dt>{s.group}</dt>
                                    <dd>{s.items.join(' · ')}</dd>
                                </div>
                            ))}
                        </dl>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default Experience;
