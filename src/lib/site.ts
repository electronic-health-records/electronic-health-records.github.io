export const SITE_URL = 'https://electronic-health-records.github.io';
export const REPO = 'https://github.com/electronic-health-records/electronic-health-records';

/** Header navigation, in order. Each name is a topic's `.topic` file. */
export const NAV = ['benefits', 'features', 'compare', 'tutorial', 'status', 'about'] as const;
export type NavName = (typeof NAV)[number];
