import Worterblick from './Worterblick';
import WhatIsWorterblick from './WhatIsWorterblick';
import Features from './Features';
import GetStarted from './GetStarted';

export type SlideEntry = {
  title: string;
  Component: React.FC<{ onUp: () => void; onDown: () => void }>;
};

export const slides: SlideEntry[] = [
  { title: 'Wörterblick', Component: Worterblick },
  { title: 'What is Wörterblick?', Component: WhatIsWorterblick },
  { title: 'Features', Component: Features },
  { title: 'Get Started', Component: GetStarted },
];

export default slides;
