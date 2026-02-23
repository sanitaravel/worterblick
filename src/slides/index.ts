import Worterblick from './Worterblick';
import WhatIsWorterblick from './WhatIsWorterblick';
import Features from './Features';
import GetStarted from './GetStarted';
import FAQ from './FAQ';

export type SlideEntry = {
  title: string;
  Component: React.FC<{ onUp: () => void; onDown: () => void }>;
};

export const slides: SlideEntry[] = [
  { title: 'Wörterblick', Component: Worterblick },
  { title: 'What is Wörterblick?', Component: WhatIsWorterblick },
  { title: 'FAQ', Component: FAQ },
  { title: 'Features', Component: Features },
  { title: 'Get Started', Component: GetStarted },
];

export default slides;
