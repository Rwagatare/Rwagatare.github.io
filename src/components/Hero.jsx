import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, ArrowUpRight } from './Icons';
import Scene from './Scene';
import './Hero.css';

// What the work reached, each a way to where it is told.
const reach = [
    { value: '5,000+', label: 'teachers reached', href: '#project-bridge' },
    { value: '150+', label: 'teachers in Rwanda, offline', href: '#project-teachable' },
    { value: '1,580+', label: 'campus users', href: '#experience' },
    { value: '$650K', label: 'raised at the youth village gala', href: '#beyond' },
];

const Hero = () => {
    return (
        <section id="top" className="hero">
            <div className="container">
                <div className="hero-grid">
                    <div className="hero-copy">
                        <a className="hero-now" href={profile.now.href} target="_blank" rel="noopener noreferrer">
                            <span className="hero-now-dot" aria-hidden="true" />
                            <span className="hero-now-label">Now</span>
                            {profile.now.label}
                            <ArrowUpRight size={12} />
                        </a>

                        <h1 className="hero-name">{profile.name}</h1>
                        <p className="hero-statement">
                            I build AI <span className="mark">people actually use</span>, and interfaces that show their work.
                        </p>
                        <p className="hero-lede">
                            Teachers on WhatsApp. Classrooms in Rwanda. <span className="hero-lede-now">Now, agents at Rivetfields.</span>
                        </p>

                        <div className="hero-cta">
                            <a href={profile.resume} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">Résumé</a>
                            <span className="hero-social">
                                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
                                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
                            </span>
                        </div>
                    </div>

                    <Scene />
                </div>

                <ul className="reach" aria-label="What the work reached">
                    {reach.map((r) => (
                        <li key={r.value}>
                            <a href={r.href}>
                                <b>{r.value}</b>
                                <span>{r.label}</span>
                                <i aria-hidden="true">›</i>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Hero;
