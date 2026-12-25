import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, ArrowUpRight, ChevronDown } from './Icons';
import './Hero.css';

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
                            I build AI <span className="mark">people actually use</span>.
                        </p>

                        <div className="hero-cta">
                            <a href={profile.resume} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">Résumé</a>
                            <span className="social-links">
                                <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
                                <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
                            </span>
                        </div>
                    </div>

                    <figure className="hero-portrait">
                        <span className="hero-imigongo" aria-hidden="true" />
                        <img
                            src={profile.photo}
                            srcSet={profile.photoSrcSet}
                            sizes={profile.photoSizes}
                            alt="Portrait of Livingstone Rwagatare"
                            width="360"
                            height="360"
                            fetchPriority="high"
                        />
                        <figcaption className="glass">
                            {['Kigali', '→', 'Santa Barbara', '→', 'Boston'].map((part, i) => (
                                <span key={i} style={{ '--i': i }} aria-hidden={part === '→' || undefined}>{part}</span>
                            ))}
                        </figcaption>
                    </figure>
                </div>
            </div>
            <a className="hero-more" href="#work" aria-label="See my work"><ChevronDown size={18} /></a>
        </section>
    );
};

export default Hero;
