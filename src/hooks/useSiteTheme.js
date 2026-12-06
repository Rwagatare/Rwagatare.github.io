import { useSyncExternalStore } from 'react';

// The site's current theme ('dark' or 'light'), following the header's toggle. Read-only:
// useTheme (the header) owns the setting; this only watches <html data-theme>.
const read = () => document.documentElement.getAttribute('data-theme') || 'dark';

const subscribe = (onChange) => {
    const watch = new MutationObserver(onChange);
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => watch.disconnect();
};

const useSiteTheme = () => useSyncExternalStore(subscribe, read, () => 'dark');

export default useSiteTheme;
