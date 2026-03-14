import React, { useEffect, useState, useRef } from 'react';
import ReviewItem from '../components/ReviewItem';
import { setOGTags } from '../utils/seo';

const Reviews: React.FC = () => {
    const [tileSize, setTileSize] = useState(200);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const TARGET = 180;

        function recalc() {
            const w = window.innerWidth || document.documentElement.clientWidth;
            const h = window.innerHeight || document.documentElement.clientHeight;

            const cols = Math.max(1, Math.ceil(w / TARGET));
            const rows = Math.max(1, Math.ceil(h / TARGET));

            const tileW = Math.ceil(w / cols);
            const tileH = Math.ceil(h / rows);

            const newTile = Math.max(40, Math.min(tileW, tileH));
            setTileSize((prev) => (prev === newTile ? prev : newTile));
        }

        recalc();
        window.addEventListener('resize', recalc);
        return () => window.removeEventListener('resize', recalc);
    }, []);

    const [bg, setBg] = useState('');

    useEffect(() => {
        let mounted = true;
        async function makeBg() {
            const { renderToStaticMarkup } = await import('react-dom/server');

            const PAD_FACTOR = 0.18; // padding relative to tileSize
            const pad = Math.round(tileSize * PAD_FACTOR);
            const origW = 327;
            const origH = 307;
            const viewW = origW + pad * 2;
            const viewH = origH + pad * 2;

            const svgEl = (
                <svg xmlns="http://www.w3.org/2000/svg" width={viewW} height={viewH} viewBox={`-${pad} -${pad} ${viewW} ${viewH}`} fill="none">
                    <rect width={viewW} height={viewH} fill="#FFFBA2" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M142.847 204.075H112.235L112.235 61.2225L142.847 61.2225L142.847 204.075ZM20.4016 0L91.8279 47.6208L91.8279 217.677L20.4016 265.297C9.13669 265.297 -0.00585937 256.155 -0.00585937 244.89L-0.00585938 20.4075C-0.00585938 9.14256 9.13669 0 20.4016 0ZM326.514 132.649C326.514 170.739 300.382 195.381 265.098 202.136L265.292 204.075V285.705C265.292 296.97 256.149 306.112 244.884 306.112L214.273 306.112C203.008 306.112 193.865 296.97 193.865 285.705L193.865 204.075H163.254L163.254 61.2225L244.884 61.2225C289.964 61.2225 326.514 87.5685 326.514 132.649Z" fill="#FFFFF9" fillOpacity="0.6" />
                </svg>
            );

            const svg = renderToStaticMarkup(svgEl);
            const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
            if (mounted) setBg(uri);
        }

        makeBg();
        return () => {
            mounted = false;
        };
    }, [tileSize]);

    const rowRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        setOGTags({
            title: 'Our students reviews — Wörterblick',
            description: 'Real student reviews of Wörterblick — short, visual lessons that help you remember vocabulary.',
            url: `${typeof window !== 'undefined' ? window.location.href : '/' }#reviews`,
            image: '/vite.svg',
        });
    }, []);

    useEffect(() => {
        function syncHeights() {
            const container = rowRef.current;
            if (!container) return;
            const cards = Array.from(container.querySelectorAll<HTMLElement>('.review-card'));
            if (!cards.length) return;
            // reset heights to measure natural height
            cards.forEach((c) => (c.style.height = 'auto'));
            const heights = cards.map((c) => Math.ceil(c.getBoundingClientRect().height));
            const max = Math.max(...heights, 0);
            cards.forEach((c) => (c.style.height = `${max}px`));
        }

        const t = setTimeout(syncHeights, 50);
        window.addEventListener('resize', syncHeights);
        return () => {
            clearTimeout(t);
            window.removeEventListener('resize', syncHeights);
        };
    }, [bg]);

    return (
        <section className="slide reviews relative min-h-screen bg-[#FFFBA2] overflow-hidden p-6 sm:p-16 pb-28 sm:pb-16 flex flex-col">
            <div
                aria-hidden
                className="absolute inset-0 pointer-events-none opacity-100"
                style={{ backgroundImage: `url("${bg}")`, backgroundRepeat: 'repeat', backgroundPosition: 'right top', backgroundSize: `${Math.round(tileSize * 1.4)}px ${Math.round(tileSize * 1.4)}px` }}
            />


            <div ref={rowRef} className="relative z-10 flex-1 flex flex-col items-center justify-center">
                <h1
                    className="m-0 text-[#F2619C] text-center font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[8rem]"
                    style={{
                        fontFamily: 'Outfit, sans-serif',
                        fontStyle: 'normal',
                        fontWeight: 800,
                        lineHeight: '85%',
                        letterSpacing: '-0.08rem',
                    }}
                >
                    Our students reviews
                </h1>

                <div className="w-full max-w-7xl mt-8">
                    <div className="reviews-track flex gap-6 items-center overflow-x-auto snap-x snap-mandatory touch-pan-x scroll-smooth px-6 sm:overflow-visible sm:snap-none sm:px-0">
                        <ReviewItem
                            name="Lena M."
                            role="A2 learner"
                            rating={5}
                            text={
                                'Wörterblick helped me actually use words in real sentences!'
                            }
                            onShare={() =>
                                setOGTags({
                                    title: `Review by Lena M. — Wörterblick`,
                                    description: 'Wörterblick helped me actually use words in real sentences!',
                                    url: `${window.location.href}#reviews`,
                                    image: '/vite.svg',
                                })
                            }
                        />

                        <ReviewItem
                            name="Markus R."
                            role="B1 learner"
                            rating={5}
                            text={'Short lessons that fit my commute — I finally stopped forgetting vocabulary.'}
                            onShare={() =>
                                setOGTags({
                                    title: `Review by Markus R. — Wörterblick`,
                                    description: 'Short lessons that fit my commute — I finally stopped forgetting vocabulary.',
                                    url: `${window.location.href}#reviews`,
                                    image: '/vite.svg',
                                })
                            }
                        />

                        <ReviewItem
                            name="Sara K."
                            role="A1 learner"
                            rating={4}
                            text={'Clear icons and examples, great for visual learners. Highly recommend.'}
                            onShare={() =>
                                setOGTags({
                                    title: `Review by Sara K. — Wörterblick`,
                                    description: 'Clear icons and examples, great for visual learners. Highly recommend.',
                                    url: `${window.location.href}#reviews`,
                                    image: '/vite.svg',
                                })
                            }
                        />
                    </div>
                </div>
            </div>
            <footer className="absolute left-0 right-0 bottom-0" style={{ background: '#F2619C' }}>
                <div className="max-w-7xl mx-auto px-8 py-6 flex flex-col md:flex-row items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                        <span className="font-bold text-lg">Wörterblick</span>
                        <a href="#signup" className="ml-4 bg-white text-[#F2619C] px-4 py-2 rounded font-semibold">Get started</a>
                    </div>

                    <div className="mt-4 md:mt-0 flex flex-col md:flex-row items-center gap-6 text-sm">
                        <nav className="flex gap-4">
                            <a href="#worterblick" className="underline">Home</a>
                            <a href="#what-is-worterblick" className="underline">What is</a>
                            <a href="#faq" className="underline">FAQ</a>
                            <a href="#benefits" className="underline">Benefits</a>
                            <a href="#reviews" className="underline">Reviews</a>
                        </nav>

                        <nav className="flex gap-4">
                            <a href="/terms" className="underline">Terms</a>
                            <a href="/privacy" className="underline">Privacy</a>
                        </nav>
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default Reviews;
