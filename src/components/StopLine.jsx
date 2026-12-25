import './StopLine.css';

// Things on one line, and the chosen one opens under it (Work, Experience).
// With a `timer` ({ running, onDone }) a ring fills around the chosen one, and the next takes its turn.
// A stop: { id, name, meta?, Mark, now? }. Round is chosen; a glow says it is happening now.
const StopLine = ({ label, stops, chosen, onChoose, panel, timer, lineRef }) => {
    const onKey = (e) => {
        const to = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!to) return;
        e.preventDefault();
        const i = stops.findIndex((s) => s.id === chosen);
        const next = stops[(i + to + stops.length) % stops.length];
        onChoose(next.id);
        document.getElementById(`stop-${next.id}`)?.focus();
    };

    return (
        <div ref={lineRef} className={`pl ${timer ? 'is-timed' : ''} ${timer?.running ? 'is-running' : ''}`} role="tablist" aria-label={label} onKeyDown={onKey} style={{ '--n': stops.length }}>
            {stops.map((s) => {
                const on = s.id === chosen;
                return (
                    <button
                        key={s.id}
                        id={`stop-${s.id}`}
                        type="button"
                        role="tab"
                        aria-selected={on}
                        aria-controls={panel}
                        tabIndex={on ? 0 : -1}
                        className={`pl-stop ${s.now ? 'is-now' : ''}`}
                        onClick={() => onChoose(s.id)}
                    >
                        <span className="pl-name">
                            {s.name}
                            {s.meta && <small>{s.meta}</small>}
                        </span>
                        <span className="pl-mark" aria-hidden="true">
                            <s.Mark />
                            {on && timer && (
                                <svg className="pl-ring" viewBox="0 0 60 60">
                                    <circle cx="30" cy="30" r="29.5" pathLength="1" onAnimationEnd={timer.onDone} />
                                </svg>
                            )}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default StopLine;
