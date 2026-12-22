import { useEffect, useState } from 'react';
import useSiteTheme from '../../hooks/useSiteTheme';
import { GUILD_HOT as HOT, GUILD_WINDOW as WIN } from './guildScreens';
import './Frames.css';
import './GuildDemo.css';

/*
 * Guild Lab in a Mac window, used the way the app is: its own sidebar and buttons move between its real
 * screens (shot from the app's page, in its Guild Lab theme, dark or light with the site). The bar under
 * the window says where you are. Tabs in its title bar switch to the setup and the film.
 */

const SCREENS = {
    today: ['Today', 'What needs you first, who is working, and your team’s week. Try Approve.'],
    inbox: ['Inbox', 'Workers ask before anything risky. Each says why, and the risk. Approve, deny or reply.'],
    'inbox-approved': ['Inbox · Approved', 'Your answer went straight back to Bookkeeper. Open the morning brief.'],
    brief: ['Inbox · Morning brief', 'Every morning, Chief sums up the night and what is waiting for you.'],
    workers: ['Workers', 'Your team at a glance. Add a worker, or open Bookkeeper.'],
    'add-worker': ['Workers · Add a worker', 'A name and a one-line job, or ask Chief to suggest one.'],
    worker: ['Workers · Bookkeeper', 'Each worker gets only the tools you switch on. Some actions still ask first.'],
    give: ['Workers · Give a task', 'Now, tonight or on a schedule.'],
    analytics: ['Analytics', 'What your team did this week, what failed and what it cost. Open Team.'],
    'analytics-team': ['Analytics · Team', 'The same week, worker by worker.'],
    connections: ['Settings · Connections', 'The tools your workers can use, and who has each. Open Google Drive.'],
    marketplace: ['Settings · Marketplace', 'Browse every tool by kind. The dimmed ones aren’t available yet.'],
    drive: ['Settings · Google Drive', 'Given to Bookkeeper, so only Bookkeeper can use it.'],
    chief: ['Chief of Staff', 'Chief proposes a worker, and nothing is created until you approve.'],
    'chief-approved': ['Chief of Staff', 'One click, and Clerk joins the team.'],
    watch: ['Clerk’s chat', 'Workers browse in Guild Lab’s own browser, and you can watch live. Try Take over.'],
    'take-over': ['Clerk’s chat · Take over', 'Click and type yourself, then hand it back.'],
    looks: ['Settings · Appearance', 'Light or dark, with colour themes and fonts.'],
    'setup-welcome': ['Setup', 'Chief says hello. Setting up takes about two minutes.'],
    'setup-pick': ['Setup · Pick your AI', 'Use the AI you already have: ChatGPT, Claude, Gemini and more.'],
    'setup-ready': ['Setup · Ready', 'Your team is ready. Press Start.'],
};

// On a phone the app's sidebar is too small to tap, so its places are also buttons under the window.
const PLACES = [['Today', 'today'], ['Inbox', 'inbox'], ['Workers', 'workers'], ['Analytics', 'analytics'], ['Chief', 'chief'], ['Clerk’s chat', 'watch'], ['Connections', 'connections'], ['Settings', 'looks']];

const pos = ({ x, y, w, h }) => ({
    left: `${(x / WIN.w) * 100}%`,
    top: `${(y / WIN.h) * 100}%`,
    width: `${(w / WIN.w) * 100}%`,
    height: `${(h / WIN.h) * 100}%`,
});

const preload = (theme, name) => {
    new Image().src = `/projects/guild/screens/${theme}/${name}.webp`;
};

const GuildDemo = ({ film, captions, poster }) => {
    const theme = useSiteTheme();
    const [mode, setMode] = useState('app'); // app | film
    const [trail, setTrail] = useState(['today']); // the screens visited, for Back
    const screen = trail[trail.length - 1];
    const [title, say] = SCREENS[screen];
    const isSetup = screen.startsWith('setup');

    // The screens one click away load ahead, so a click shows the next screen at once.
    useEffect(() => {
        for (const h of HOT[screen]) preload(theme, h.to);
    }, [screen, theme]);

    const go = (to) => setTrail((t) => (to === t[t.length - 1] ? t : [...t, to]));
    const back = () => setTrail((t) => (t.length > 1 ? t.slice(0, -1) : t));
    const open = (m, start) => {
        setMode(m);
        if (start) setTrail([start]);
    };

    return (
        <div className="bframe gdemo">
            <div className="bframe-bar">
                <span className="bframe-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="gdemo-title">Guild Lab</span>
                <div className="segmented gdemo-tabs" role="tablist" aria-label="Views">
                    <button role="tab" aria-selected={mode === 'app' && !isSetup} onClick={() => open('app', isSetup ? 'today' : null)}>The app</button>
                    <button role="tab" aria-selected={mode === 'app' && isSetup} onClick={() => open('app', 'setup-welcome')}>Setup</button>
                    <button role="tab" aria-selected={mode === 'film'} onClick={() => open('film')}>The film</button>
                </div>
            </div>

            {mode === 'film' ? (
                <div className="gdemo-view">
                    <video src={film} poster={poster} controls playsInline preload="metadata" aria-label="Guild Lab’s 86-second film">
                        <track kind="captions" src={captions} srcLang="en" label="English" />
                    </video>
                </div>
            ) : (
                <>
                    <div className="gdemo-view">
                        <img key={`${theme}-${screen}`} src={`/projects/guild/screens/${theme}/${screen}.webp`} alt={`Guild Lab, ${title}: ${say}`} draggable="false" />
                        {HOT[screen].map((h, k) => (
                            <button
                                key={`${screen}-${h.label}-${h.x}-${h.y}`}
                                type="button"
                                className={`gdemo-hot${k === 0 ? ' is-next' : ''}`}
                                style={pos(h)}
                                onClick={() => go(h.to)}
                                aria-label={h.label}
                                title={h.label}
                            />
                        ))}
                    </div>
                    <div className="gdemo-bar">
                        <span className="gdemo-where">
                            <span className="work-kicker">{title}</span>
                            <span className="gdemo-say" aria-live="polite">{say}</span>
                        </span>
                        <button type="button" className="gdemo-back" onClick={back} disabled={trail.length < 2} aria-label="Back">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                            Back
                        </button>
                    </div>
                    {!isSetup && (
                        <div className="gdemo-places" aria-label="Places in Guild Lab">
                            {PLACES.map(([label, to]) => (
                                <button key={to} type="button" aria-pressed={SCREENS[screen][0].startsWith(SCREENS[to][0])} onClick={() => go(to)}>{label}</button>
                            ))}
                        </div>
                    )}
                </>
            )}

        </div>
    );
};

export default GuildDemo;
