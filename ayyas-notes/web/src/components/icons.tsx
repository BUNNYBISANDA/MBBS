import React from 'react';
const I = ({ children, label }: { children: React.ReactNode; label?: string }) => (
  <svg className="i" viewBox="0 0 24 24" aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label}>{children}</svg>
);
export const Search = () => <I><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></I>;
export const Home = () => <I><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /></I>;
export const Folder = () => <I><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></I>;
export const Paper = () => <I><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></I>;
export const Menu = () => <I><path d="M4 7h16M4 12h16M4 17h16" /></I>;
export const Chevron = () => <I><path d="m9 6 6 6-6 6" /></I>;
export const Sun = () => <I><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></I>;
export const Moon = () => <I><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></I>;
export const Fit = () => <I><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></I>;
export const Layout = () => <I><rect x="3" y="4" width="7" height="6" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="14" width="7" height="6" rx="1.5" /><path d="M10 7h2v10h2M12 7h2" /></I>;
export const Rotate = () => <I><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4v5h-5" /></I>;
export const Expand = () => <I><path d="M7 9l5-5 5 5M7 15l5 5 5-5" /></I>;
export const Collapse = () => <I><path d="M7 5l5 5 5-5M7 19l5-5 5 5" /></I>;
export const Full = () => <I><path d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6" /></I>;
export const ExitFull = () => <I><path d="M3 9h6V3M21 9h-6V3M3 15h6v6M21 15h-6v6" /></I>;
export const Plus = () => <I><path d="M12 5v14M5 12h14" /></I>;
export const Minus = () => <I><path d="M5 12h14" /></I>;
export const Link = () => <I><path d="M7 17 17 7M9 7h8v8" /></I>;
export const Image = () => <I><rect x="3" y="4" width="18" height="16" rx="2.5" /><circle cx="9" cy="10" r="1.6" /><path d="m4 17 5-5 4 4 3-3 4 4" /></I>;
export const Close = () => <I><path d="M6 6l12 12M18 6 6 18" /></I>;
export const Eye = () => <I><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></I>;
export const User = () => <I><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></I>;
export const Flip = () => <I><path d="M12 3v18M8 7 3 12l5 5V7zM16 7l5 5-5 5V7z" /></I>;
export const List = () => <I><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></I>;
export const Focus = () => <I><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></I>;
