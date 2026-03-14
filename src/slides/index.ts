import Worterblick from './Worterblick';
import BenefitsTable from './BenefitsTable';
import WhatIsWorterblick from './WhatIsWorterblick';
import FAQ from './FAQ';

export type SlideEntry = {
  title: string;
  Component: React.FC<{ onUp: () => void; onDown: () => void }>;
};

export const slides: SlideEntry[] = [
  { title: 'Wörterblick', Component: Worterblick },
  { title: 'What is Wörterblick?', Component: WhatIsWorterblick },
  { title: 'FAQ', Component: FAQ },
  { title: 'Future of language lessons', Component: BenefitsTable },
];

export default slides;
