import { lazy, Suspense, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import Eyebrow from './Eyebrow';
import Community from './Community';
import './BeyondTheCode.css';

// Book notes load only when the Reading tab is opened.
const Reading = lazy(() => import('./Reading'));

const TABS = [
    { id: 'community', label: 'Community' },
    { id: 'reading', label: 'Reading' },
];

const BeyondTheCode = () => {
    const revealRef = useScrollReveal();
    const [tab, setTab] = useState('community');
    // Reading loads on first open, then stays mounted so tab switches are instant.
    const [readingLoaded, setReadingLoaded] = useState(false);
    const pick = (id) => {
        setTab(id);
        if (id === 'reading') setReadingLoaded(true);
    };

    return (
        <section id="beyond" className="section">
            <div className="container reveal" ref={revealRef}>
                <header className="section-head beyond-head">
                    <div>
                        <Eyebrow>Beyond the code</Eyebrow>
                        <h2 className="section-title">
                            Why I build, <span className="mark">and what I&rsquo;m reading.</span>
                        </h2>
                    </div>
                    <div className="segmented" role="tablist" aria-label="Beyond the code">
                        {TABS.map((t) => (
                            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => pick(t.id)}>{t.label}</button>
                        ))}
                    </div>
                </header>

                {/* The two lie on each other and the taller sets the size, so switching tabs never moves the layout. */}
                <div className="beyond-panel">
                    <div className={`beyond-pane ${tab === 'community' ? 'is-active' : ''}`} inert={tab !== 'community'}>
                        <Community />
                    </div>
                    {readingLoaded && (
                        <div className={`beyond-pane ${tab === 'reading' ? 'is-active' : ''}`} inert={tab !== 'reading'}>
                            <Suspense fallback={null}>
                                <Reading />
                            </Suspense>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default BeyondTheCode;
