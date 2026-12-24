import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import Eyebrow from './Eyebrow';
import useTilt from '../hooks/useTilt';
import useSiteTheme from '../hooks/useSiteTheme';
import { GitHubIcon, ArrowDown, ArrowUpRight } from './Icons';
// Demos only render inside an opened project, so load them on demand.
const WhatsAppDemo = lazy(() => import('./demos/WhatsAppDemo'));
const BrowserDemo = lazy(() => import('./demos/BrowserDemo'));
const PhoneGallery = lazy(() => import('./demos/PhoneGallery'));
const GuildDemo = lazy(() => import('./demos/GuildDemo'));
import { BridgePreview, BrowserPreview, PhonesPreview, RivetPreview } from './demos/Previews';
import { BridgeMark, TeachableMark, MirrorMark, GuildMark, RivetMark } from './ProjectMarks';
import './Work.css';
import './WorkLine.css';

// Guild Lab's card in the grid: its Today, in the site's theme.
const GuildPreview = () => <BrowserPreview src={`/projects/guild/today-${useSiteTheme()}-800.webp`} />;

const projects = [
    {
        id: 'bridge',
        short: 'WhatsApp Bridge',
        Mark: BridgeMark,
        kicker: 'In production · Ghana & Rwanda',
        title: 'Playlab WhatsApp Bridge',
        teaser: 'AI tutors on the one app every teacher already has.',
        cta: 'Message the bot',
        pitch: 'AI tutors on the one app every teacher already has. The phone below runs the real command set, and the trace shows what the server does with each message.',
        // TODO(Livingstone): is the Bridge the same system as the MIT RAISE pipeline (a capstone MIT took into production), or two separate systems? This decides where "5,000+ teachers reached" and "79+ tests in CI" appear, and whether the "In production" status stays.
        // TODO(Livingstone): problem / role / outcome lines for the Playlab WhatsApp Bridge? (No such fields exist yet; tell me the text and where it goes.)
        impact: [['5,000+', 'teachers reached'], ['79+', 'tests in CI']],
        stack: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'Meta Cloud API', 'Docker'],
        notes: [
            'The webhook returns 200 at once and processes in a background task, so Meta never retries or double-sends.',
            'Phone numbers are salted and SHA-256 hashed before anything touches the database.',
            'A 3-second debounce collapses bursts of messages into one LLM call. Commands skip it.',
            'Swap WhatsApp provider (Meta ↔ Twilio) or model (Playlab ↔ Claude) with one env var.',
        ],
        links: [{ label: 'Source', href: 'https://github.com/Rwagatare/playlab-whatsapp-bridge', icon: 'gh' }],
        Preview: BridgePreview,
        Demo: WhatsAppDemo,
    },
    {
        id: 'teachable',
        short: 'Teachable Machine',
        Mark: TeachableMark,
        kicker: 'Deployed · MIT RAISE / Day of AI',
        title: 'Teachable Machine v3',
        teaser: 'Train a model on your webcam, entirely in your browser. Works offline.',
        cta: 'Train a model',
        pitch: 'Google’s Teachable Machine, rebuilt to keep working when the internet doesn’t. Open the Live tab to train a model on your webcam. It all runs in your browser, and no frame leaves your device.',
        impact: [['150+', 'teachers in Rwanda'], ['Offline', 'installable PWA']],
        stack: ['TensorFlow.js', 'MobileNet', 'Workbox', 'PWA', 'JavaScript'],
        notes: [
            'Built at MIT RAISE / Day of AI for Rwandan classrooms with unreliable internet and low-powered Android phones; deployed to 150+ teachers.',
            'A Workbox service worker precaches the app and model (CacheFirst), so classrooms can train with no connection.',
            'Predictions stay steady on low-end Android phones thanks to a 10-frame smoothing buffer and a 65% confidence gate.',
            'Keyboard navigation, visible focus, high contrast, and light/dark themes.',
        ],
        links: [
            { label: 'Open live app', href: 'https://rwagatare.github.io/teachable-machine-v3/', icon: 'out' },
            { label: 'Source', href: 'https://github.com/Rwagatare/teachable-machine-v3', icon: 'gh' },
        ],
        Preview: () => <BrowserPreview src="/projects/teachable-machine/training-800.webp" />,
        Demo: () => (
            <BrowserDemo
                url="https://rwagatare.github.io/teachable-machine-v3/"
                allow="camera; microphone; fullscreen"
                shots={[
                    { label: 'Training', src: '/projects/teachable-machine/training.webp', alt: 'Teachable Machine v3 training a Green class from the webcam, with 100% confidence and the matching emoji output' },
                    { label: 'Dark', src: '/projects/teachable-machine/training-dark.webp', alt: 'Teachable Machine v3 in dark mode' },
                    { label: 'Welcome', src: '/projects/teachable-machine/landing.webp', alt: 'Teachable Machine v3 landing screen with a narrated tutorial button' },
                ]}
            />
        ),
    },
    {
        id: 'mirrorme',
        short: 'MirrorMe',
        Mark: MirrorMark,
        kicker: 'Open source · Local-first',
        title: 'MirrorMe',
        teaser: 'A planner whose AI never leaves your laptop. $0 forever.',
        cta: 'Tour the app',
        pitch: 'A planner whose AI never leaves your laptop. It costs $0, needs no API keys, and your life stays in a SQLite file you own.',
        impact: [['$0', 'forever'], ['100%', 'on-device AI']],
        stack: ['Python', 'FastAPI', 'SQLite', 'ChromaDB', 'Ollama', 'React'],
        notes: [
            'A local Llama 3.2 model reads your tasks, goals and habits through ChromaDB retrieval.',
            'The assistant emits structured action tags, which the backend turns into real tasks on your Path.',
            'Works offline and installs as a PWA on your phone over your home network.',
        ],
        links: [{ label: 'Source', href: 'https://github.com/Rwagatare/MirrorMe', icon: 'gh' }],
        Preview: () => <PhonesPreview back="/projects/mirrorme/mirror.webp" front="/projects/mirrorme/path.webp" />,
        Demo: () => (
            <PhoneGallery
                note="Demo data. The real app runs entirely on your own machine."
                shots={[
                    { label: 'Path', src: '/projects/mirrorme/path.webp', alt: 'MirrorMe Path view: a vertical trail of today’s tasks with star ratings', caption: 'Your day as a trail: finish one task to unlock the next.' },
                    { label: 'Planner', src: '/projects/mirrorme/planner.webp', alt: 'MirrorMe weekly planner board', caption: 'A 7-day board that syncs into the Path automatically.' },
                    { label: 'Goals', src: '/projects/mirrorme/goals.webp', alt: 'MirrorMe goals tree with progress per goal', caption: 'Each goal is a branch that grows as milestones land.' },
                    { label: 'Mirror', src: '/projects/mirrorme/mirror.webp', alt: 'MirrorMe Mirror view with a heatmap of daily ratings', caption: 'A heatmap of your daily ratings, so you can see your patterns.' },
                    { label: 'AI', src: '/projects/mirrorme/ai.webp', alt: 'MirrorMe on-device AI assistant answering a planning question', caption: 'A local LLM that reads your tasks and goals and adds tasks for you.' },
                ]}
            />
        ),
    },
    {
        id: 'guild',
        short: 'Guild Lab',
        Mark: GuildMark,
        now: true,
        kicker: 'Now building · Mac app',
        title: 'Guild Lab',
        teaser: 'A small team of AI workers on your Mac. Your crew does the work; you make the calls.',
        cta: 'Try the app',
        pitch: 'A Mac app for running a small team of AI workers, led by a Chief of Staff. Workers do real work and report to one Inbox, and anything risky waits for your approval. Use it below on the app’s real screens: its sidebar and buttons work. Or run the setup, or watch the 86-second film.',
        impact: [['1 Inbox', 'for the whole team'], ['You', 'approve anything risky']],
        stack: ['Swift', 'TypeScript', 'JavaScript', 'OpenClaw', 'Node.js'],
        notes: [
            'Founder / Product Lead: one person safely running a team of AI workers.',
            'Not released to the public yet: the 7 stable releases so far are private, by invitation only.',
            '271 merged PRs in about five weeks, building with Claude Code and Codex.',
            'Documented more than 45 dated design decisions in a handover wiki and built an eval workflow of 17 synthetic expense claims.',
            'The Chief of Staff proposes work as cards, such as a new worker or a task. Nothing it proposes runs until you approve it.',
            'An approval says why the worker is asking and what the risk is. Your answer goes straight back to it.',
            'Each worker gets only the tools you switch on, and each action is either allowed or asks you first. Google Drive given to Bookkeeper can be used by Bookkeeper alone.',
            'A worker with Gmail can read your mail and draft replies. Sending always asks you first.',
            'Analytics shows where the work went: tasks done and failed, what waits on you and the estimated AI cost, by worker and by department.',
            'Workers browse the web in Guild Lab’s own browser. Watch live, or take over, click and type yourself, then hand it back.',
            'Chief’s eyes sit either side of the MacBook notch and follow your pointer. Hover to see what needs you, or turn on “Hey Chief” to call by voice.',
            'It runs its own pinned engine (OpenClaw) on your Mac, in its own folder. The thinking comes from the AI you pick.',
        ],
        links: [
            { label: 'Mac app · Not released yet', soon: true },
            { label: 'Full-screen film', href: '/projects/guild/guild-intro.mp4', icon: 'out' },
            { label: 'Technical overview (PDF)', href: '/projects/guild/guild-technical-overview.pdf', icon: 'file', download: 'Guild Lab technical overview.pdf' },
        ],
        Preview: GuildPreview,
        Demo: () => <GuildDemo film="/projects/guild/guild-intro.mp4" captions="/projects/guild/guild-intro.en.vtt" poster="/projects/guild/poster.webp" />,
    },
    {
        id: 'rivetfields',
        short: 'Rivetfields',
        Mark: RivetMark,
        now: true,
        kicker: 'Now building · Co-founder',
        title: 'Rivetfields',
        teaser: 'RL environments, frontier-distilled benchmarks, and private inference in your own cloud.',
        cta: 'rivetfields.com',
        href: 'https://rivetfields.com',
        Preview: RivetPreview,
    },
];

const openable = projects.filter((p) => !p.href);
const MORPH = 'project-morph';

const projectFromHash = () => {
    const m = window.location.hash.match(/^#project-([\w-]+)$/);
    return (m && openable.find((p) => p.id === m[1])) || null;
};

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Run a DOM update inside a view transition when the browser supports it.
const transition = (update) => {
    if (!document.startViewTransition || reduceMotion()) {
        update();
        return;
    }
    document.startViewTransition(() => flushSync(update));
};

const LinkIcon = ({ kind }) => (kind === 'gh' ? <GitHubIcon size={15} /> : kind === 'file' ? <ArrowDown size={13} /> : <ArrowUpRight size={13} />);

/* ── Expanded project ─────────────────────────────── */

const Sheet = ({ project, onClose, onStep }) => {
    const closeRef = useRef(null);
    const scrollRef = useRef(null);
    const { Demo } = project;
    const index = openable.indexOf(project);
    const prev = openable[(index - 1 + openable.length) % openable.length];
    const next = openable[(index + 1) % openable.length];

    useEffect(() => {
        const opener = document.activeElement;
        closeRef.current?.focus({ preventScroll: true });
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = overflow;
            opener?.focus?.({ preventScroll: true });
        };
    }, []);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: 0 });
    }, [project]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose();
            // Text fields and a film use the arrow keys themselves.
            const ownsArrows = e.target instanceof Element && e.target.closest('input, textarea, video, [contenteditable]');
            if (ownsArrows) return;
            if (e.key === 'ArrowRight') onStep(1);
            if (e.key === 'ArrowLeft') onStep(-1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose, onStep]);

    return createPortal(
        <div className="sheet-scrim" onClick={onClose}>
            <div
                className="sheet"
                role="dialog"
                aria-modal="true"
                aria-labelledby="sheet-title"
                onClick={(e) => e.stopPropagation()}
                style={{ viewTransitionName: MORPH }}
            >
                <div className="sheet-bar">
                    <span className="sheet-crumb">
                        <span className="sheet-dots" aria-hidden="true">
                            {openable.map((p) => <i key={p.id} className={p === project ? 'on' : ''} />)}
                        </span>
                        <span className="sheet-crumb-title">{project.title}</span>
                    </span>
                    <span className="sheet-actions">
                        <button className="sheet-btn" onClick={() => onStep(-1)} aria-label={`Previous: ${prev.title}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                        </button>
                        <button className="sheet-btn" onClick={() => onStep(1)} aria-label={`Next: ${next.title}`}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
                        </button>
                        <button ref={closeRef} className="sheet-btn sheet-close" onClick={onClose} aria-label="Close project">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
                        </button>
                    </span>
                </div>

                <div className="sheet-scroll" ref={scrollRef}>
                    <div className="sheet-inner" key={project.id}>
                        <header className="work-head">
                            <div className="work-intro">
                                <span className="work-kicker">{project.kicker}</span>
                                <h3 id="sheet-title" className="work-title">{project.title}</h3>
                            </div>
                            <div className="work-links">
                                {project.links.map((l) => (l.soon ? (
                                    <span key={l.label} className="btn btn-secondary btn-sm is-soon" aria-disabled="true">{l.label}</span>
                                ) : (
                                    <a key={l.href} href={l.href} className="btn btn-secondary btn-sm" {...(l.download ? { download: l.download } : { target: '_blank', rel: 'noopener noreferrer' })}>
                                        <LinkIcon kind={l.icon} /> {l.label}
                                    </a>
                                )))}
                            </div>
                        </header>

                        <div className="work-stage surface">
                            <Suspense fallback={<div className="work-stage-loading" aria-busy="true">Loading demo…</div>}>
                                <Demo />
                            </Suspense>
                        </div>

                        <p className="work-pitch">{project.pitch}</p>

                        <div className="work-foot">
                            <ul className="work-notes">
                                {project.notes.map((n) => <li key={n}>{n}</li>)}
                            </ul>
                            <div className="work-side">
                                <dl className="work-impact">
                                    {project.impact.map(([v, k]) => (
                                        <div key={k}>
                                            <dt>{k}</dt>
                                            <dd>{v}</dd>
                                        </div>
                                    ))}
                                </dl>
                                <div className="work-stack">
                                    {project.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                                </div>
                            </div>
                        </div>

                        <button className="sheet-next surface" onClick={() => onStep(1)}>
                            <span className="work-kicker">Next project</span>
                            <strong>{next.title}</strong>
                            <span>{next.teaser}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

/* ── Gallery card ─────────────────────────────────── */

const Card = ({ project, onOpen, hidden }) => {
    const tilt = useTilt(1.5);
    const { Preview } = project;
    const body = (
        <>
            <span className="gal-visual"><Preview /></span>
            <span className="gal-copy">
                <span className="work-kicker">{project.kicker}</span>
                <strong className="gal-title">{project.title}</strong>
                <span className="gal-teaser">{project.teaser}</span>
                <span className="gal-foot">
                    <span className={`gal-cta ${project.href ? 'is-link' : ''}`}>
                        {project.cta}
                        {project.href ? <ArrowUpRight size={12} /> : <span aria-hidden="true">›</span>}
                    </span>
                    {project.impact && (
                        <span className="gal-stats">
                            {project.impact.map(([v, k]) => (
                                <span key={k} className="gal-stat">
                                    <b>{v}</b>
                                    <small>{k}</small>
                                </span>
                            ))}
                        </span>
                    )}
                </span>
            </span>
        </>
    );

    const shared = {
        className: 'gal-card surface spotlight',
        onMouseMove: tilt.onMouseMove,
        onMouseLeave: tilt.onMouseLeave,
        'data-project': project.id,
        style: hidden ? { visibility: 'hidden' } : undefined,
    };

    return project.href ? (
        <a {...shared} href={project.href} target="_blank" rel="noopener noreferrer">{body}</a>
    ) : (
        <button type="button" {...shared} onClick={(e) => onOpen(project, e.currentTarget)} aria-haspopup="dialog">{body}</button>
    );
};

/* ── Section ──────────────────────────────────────── */

const Work = () => {
    const headRef = useScrollReveal();
    const stageRef = useRef(null);
    const [open, setOpen] = useState(projectFromHash);
    const [chosen, setChosen] = useState(() => projectFromHash() ?? projects[0]);

    const cardEl = () => stageRef.current?.querySelector('[data-project]');

    const openProject = useCallback((project, el = cardEl()) => {
        history.replaceState(null, '', `#project-${project.id}`);
        if (el) el.style.viewTransitionName = MORPH;
        transition(() => {
            if (el) el.style.viewTransitionName = '';
            setOpen(project);
        });
    }, []);

    // The card is already the project that was open, also after stepping through others.
    const close = useCallback(() => {
        history.replaceState(null, '', '#work');
        const el = cardEl();
        transition(() => {
            setOpen(null);
            if (el) el.style.viewTransitionName = MORPH;
        });
        // Clear the name once the morph has had time to finish.
        setTimeout(() => {
            if (el) el.style.viewTransitionName = '';
        }, 700);
    }, []);

    const step = useCallback((dir) => {
        const i = openable.indexOf(open);
        const next = openable[(i + dir + openable.length) % openable.length];
        history.replaceState(null, '', `#project-${next.id}`);
        setOpen(next);
        setChosen(next);
    }, [open]);

    // Deep links: #project-<id> (experience links).
    useEffect(() => {
        if (projectFromHash()) document.getElementById('work')?.scrollIntoView({ behavior: 'auto' });
        const fromHash = () => {
            const project = projectFromHash();
            if (!project) return;
            document.getElementById('work')?.scrollIntoView({ behavior: 'auto' });
            setChosen(project);
            setOpen(project);
        };
        window.addEventListener('hashchange', fromHash);
        return () => window.removeEventListener('hashchange', fromHash);
    }, []);

    const onKey = (e) => {
        const to = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!to) return;
        e.preventDefault();
        const next = projects[(projects.indexOf(chosen) + to + projects.length) % projects.length];
        setChosen(next);
        document.getElementById(`pl-${next.id}`)?.focus();
    };

    return (
        <section id="work" className="section work">
            <div className="container reveal" ref={headRef}>
                <header className="section-head">
                    <Eyebrow>Selected work</Eyebrow>
                    <h2 className="section-title">
                        <span className="mark">Try it.</span>
                    </h2>
                </header>

                <div className="pl" role="tablist" aria-label="Projects" onKeyDown={onKey}>
                    {projects.map((p) => {
                        const on = p === chosen;
                        return (
                            <button
                                key={p.id}
                                id={`pl-${p.id}`}
                                type="button"
                                role="tab"
                                aria-selected={on}
                                aria-controls="pl-stage"
                                tabIndex={on ? 0 : -1}
                                className={`pl-stop ${p.now ? 'is-now' : ''}`}
                                onClick={() => setChosen(p)}
                            >
                                <span className="pl-name">{p.short}</span>
                                <span className="pl-mark" aria-hidden="true"><p.Mark /></span>
                            </button>
                        );
                    })}
                </div>

                <div id="pl-stage" className="pl-stage" ref={stageRef} role="tabpanel" aria-labelledby={`pl-${chosen.id}`}>
                    <Card key={chosen.id} project={chosen} onOpen={openProject} hidden={open?.id === chosen.id} />
                </div>
            </div>

            {open && <Sheet project={open} onClose={close} onStep={step} />}
        </section>
    );
};

export default Work;
