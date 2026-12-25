// One small drawn mark for each project, in the site's ink.
export const BridgeMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 11.6a7.6 7.6 0 0 1-11 6.8L4.4 20l1.5-4.4A7.6 7.6 0 1 1 20 11.6Z" /><path d="M9.2 11.6h.01M12.4 11.6h.01M15.6 11.6h.01" strokeWidth="2" /></svg>
);
export const TeachableMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="7" r="2" /><circle cx="5" cy="17" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /><path d="m6.8 8.2 3.4 2.6M6.8 15.8l3.4-2.6M14 12h3" /></svg>
);
export const MirrorMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="5.5" r="2" /><circle cx="16.5" cy="12" r="2" /><circle cx="8" cy="18.5" r="2" /><path d="M9 5.8c4 .4 6.4 1.6 7.2 4.2M15.6 13.8c-1 2.6-2.8 4-5.6 4.6" /></svg>
);
// Guild Lab's own mark: asleep, and awake under the pointer.
export const GuildMark = () => (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round">
        <path d="M52 32 A20 20 0 1 1 46.14 17.86" strokeWidth="6" /><path d="M39.5 32 H52" strokeWidth="5.6" />
        <path className="pm-asleep" d="M21.5 32 H27.5 M36.5 32 H39.5" strokeWidth="5.6" />
        <g className="pm-awake"><circle cx="24.5" cy="32" r="4.4" fill="currentColor" stroke="none" /><circle cx="39.5" cy="32" r="4.4" fill="currentColor" stroke="none" /><path d="M28.6 40.2 Q32 43.6 35.4 40.2" strokeWidth="2.4" /></g>
    </svg>
);
export const RivetMark = () => (
    <svg viewBox="0 0 32 40" fill="currentColor"><path d="M4 4h16a8 8 0 0 1 8 8v4H16a4 4 0 0 0-4 4v16H4z" /><path d="M16 20h12v16H16z" opacity=".45" /></svg>
);

// Drawn for the work done there, not their logos.
export const DayMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18.5h18M6.5 18.5a5.5 5.5 0 0 1 11 0M12 5.5v3M4.6 9.6l2 2M19.4 9.6l-2 2" /></svg>
);
export const CampusMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="6.5" y="3" width="11" height="18" rx="2.6" /><path d="m9.4 9 1.2 1.2L13 7.8M9.6 14h4.8M9.6 17h3" /></svg>
);
export const SchoolMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5 2.500 9.500 12 14l9.500-4.500L12 5ZM6.500 11.500v4.700c3.300 2.400 7.700 2.400 11 0v-4.700M21.500 9.500v5.500" /></svg>
);

// The reading list's themes.
export const ScalesMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M8 20h8M5 7h14M5 7l-2.6 6.2a2.8 2.8 0 0 0 5.2 0L5 7ZM19 7l-2.6 6.2a2.8 2.8 0 0 0 5.2 0L19 7Z" /></svg>
);
export const MindsMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="5.6" /><rect x="10.6" y="6.4" width="11" height="11.2" rx="2.4" /></svg>
);
export const CompassMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1.8" /><path d="m11.2 6.7-5 13.3M12.8 6.7l5 13.3M7.6 15.6c2.8 1.7 6 1.7 8.8 0" /></svg>
);
export const OpenBookMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 6.600C10 5 7.200 4.600 3.500 4.800v13.400c3.700-.2 6.500.2 8.500 1.800 2-1.600 4.800-2 8.500-1.800V4.800C16.800 4.600 14 5 12 6.600ZM12 6.600V20" /></svg>
);
export const SparkMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3.500c.7 5.200 3.300 7.800 8.500 8.500-5.200.7-7.800 3.300-8.500 8.500-.7-5.200-3.300-7.800-8.500-8.500 5.200-.7 7.800-3.300 8.500-8.500Z" /></svg>
);
export const CraftMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.600 5l-3.200 14" /></svg>
);

// Community: people around a table, the sewing machines in the workspace, and a voice in a room.
export const CircleMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3.4" /><circle cx="12" cy="4.400" r="1.900" /><circle cx="5.400" cy="16" r="1.900" /><circle cx="18.600" cy="16" r="1.900" /></svg>
);
export const SewingMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 19.500h18M5.500 19.500v-3h13v3M18.500 16.500v-10h-14v4.500h9.500v5.500M7.500 11v3" /><circle cx="18.500" cy="6.500" r="1.800" /></svg>
);
export const VoiceMark = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6" /></svg>
);
