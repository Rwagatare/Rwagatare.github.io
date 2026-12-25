import { Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUpRight, GitHubIcon } from './Icons';
import './ProjectSheet.css';

const LinkIcon = ({ kind }) => (kind === 'gh' ? <GitHubIcon size={15} /> : kind === 'file' ? <ArrowDown size={13} /> : <ArrowUpRight size={13} />);

const Glyph = ({ d, size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

// A project, opened: its card grown, with the demo on the left and the words on the right.
// "How it works" puts the notes where the demo was.
const ProjectSheet = ({ project, prev, next, morph, onClose, onStep }) => {
    const closeRef = useRef(null);
    const scrollRef = useRef(null);
    const demoRef = useRef(null);
    // The project whose notes are open, so each project opens on its demo.
    const [notesOf, setNotesOf] = useState(null);
    const notes = notesOf === project.id;
    const { Demo } = project;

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

    const showNotes = () => {
        // The demo stays as it was left, but a film doesn't play on unseen.
        demoRef.current?.querySelectorAll('video').forEach((v) => v.pause());
        setNotesOf(project.id);
    };

    return createPortal(
        <div className="sheet-scrim" onClick={onClose}>
            <div
                className="sheet"
                role="dialog"
                aria-modal="true"
                aria-labelledby="sheet-title"
                onClick={(e) => e.stopPropagation()}
                style={{ viewTransitionName: morph }}
            >
                <div className="sheet-bar">
                    <div className="segmented" role="tablist" aria-label={project.title}>
                        <button role="tab" aria-selected={!notes} onClick={() => setNotesOf(null)}>Try it</button>
                        <button role="tab" aria-selected={notes} onClick={showNotes}>How it works</button>
                    </div>
                    <span className="sheet-actions">
                        <button className="sheet-btn" onClick={() => onStep(-1)} aria-label={`Previous: ${prev.title}`}><Glyph d="m15 18-6-6 6-6" /></button>
                        <button className="sheet-btn" onClick={() => onStep(1)} aria-label={`Next: ${next.title}`}><Glyph d="m9 18 6-6-6-6" /></button>
                        <button ref={closeRef} className="sheet-btn" onClick={onClose} aria-label="Close project"><Glyph d="M18 6 6 18M6 6l12 12" size={14} /></button>
                    </span>
                </div>

                <div className="sheet-body" ref={scrollRef} key={project.id}>
                    <div className="sheet-demo" ref={demoRef} hidden={notes}>
                        <Suspense fallback={<div className="sheet-loading" aria-busy="true">Loading demo…</div>}>
                            <Demo />
                        </Suspense>
                    </div>
                    <div className="sheet-notes" hidden={!notes}>
                        <ul className={project.notes.length > 5 ? 'is-many' : ''}>
                            {project.notes.map((n) => <li key={n}>{n}</li>)}
                        </ul>
                        <div className="sheet-stack">
                            {project.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                        </div>
                    </div>

                    <div className="sheet-about">
                        <header>
                            <span className="work-kicker">{project.kicker}</span>
                            <h3 id="sheet-title" className="sl-title">{project.title}</h3>
                            <p className="sl-text">{project.pitch}</p>
                        </header>
                        <footer>
                            <span className="gal-stats">
                                {project.impact.map(([v, k]) => (
                                    <span key={k} className="gal-stat"><b>{v}</b><small>{k}</small></span>
                                ))}
                            </span>
                            <div className="sheet-links">
                                {project.links.map((l) => (l.soon ? (
                                    <span key={l.label} className="btn btn-secondary btn-sm is-soon" aria-disabled="true">{l.label}</span>
                                ) : (
                                    <a key={l.href} href={l.href} className="btn btn-secondary btn-sm" {...(l.download ? { download: l.download } : { target: '_blank', rel: 'noopener noreferrer' })}>
                                        <LinkIcon kind={l.icon} /> {l.label}
                                    </a>
                                )))}
                            </div>
                        </footer>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ProjectSheet;
