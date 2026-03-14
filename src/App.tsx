
import React from 'react';
import './App.css';
import { SlideSelector } from './SlideSelector';
import { slides } from './slides';

function App() {
	const [currentSlide, setCurrentSlide] = React.useState(0);

	// Touch swipe tracking for mobile up/down navigation
	const touchStartRef = React.useRef<{ x: number; y: number } | null>(null);

	const handleTouchStart = (e: React.TouchEvent) => {
		const t = e.touches[0];
		touchStartRef.current = { x: t.clientX, y: t.clientY };
	};

	const handleTouchEnd = (e: React.TouchEvent) => {
		if (!touchStartRef.current) return;
		const t = e.changedTouches[0];
		const dx = t.clientX - touchStartRef.current.x;
		const dy = t.clientY - touchStartRef.current.y;
		const absX = Math.abs(dx);
		const absY = Math.abs(dy);
		const threshold = 50; // px

		// Vertical swipe must exceed threshold and be more vertical than horizontal
		if (absY > threshold && absY > absX) {
			if (dy < 0) {
				// swipe up -> next slide
				setCurrentSlide((s) => Math.min(slides.length - 1, s + 1));
			} else if (dy > 0) {
				// swipe down -> previous slide
				setCurrentSlide((s) => Math.max(0, s - 1));
			}
		}

		touchStartRef.current = null;
	};

	// Scroll wheel navigation
	React.useEffect(() => {
		const handleWheel = (e: WheelEvent) => {
			if (e.deltaY > 0) {
				setCurrentSlide((s) => Math.min(slides.length - 1, s + 1));
			} else if (e.deltaY < 0) {
				setCurrentSlide((s) => Math.max(0, s - 1));
			}
		};
		window.addEventListener('wheel', handleWheel);
		return () => window.removeEventListener('wheel', handleWheel);
	}, []);

	// Keyboard arrow navigation
	React.useEffect(() => {
		const handleKey = (e: KeyboardEvent) => {
			if (e.key === 'ArrowUp') {
				setCurrentSlide((s) => Math.max(0, s - 1));
			} else if (e.key === 'ArrowDown') {
				setCurrentSlide((s) => Math.min(slides.length - 1, s + 1));
			}
		};
		window.addEventListener('keydown', handleKey);
		return () => window.removeEventListener('keydown', handleKey);
	}, []);

	// Hash-based navigation (allow footer links to change slides)
	React.useEffect(() => {
		const slugMap: Record<string, number> = {
			worterblick: 0,
			'what-is-worterblick': 1,
			faq: 2,
			benefits: 3,
			reviews: 4,
		};

		function applyHash() {
			if (typeof window === 'undefined') return;
			const hash = window.location.hash.replace(/^#/, '');
			if (!hash) return;
			const idx = slugMap[hash];
			if (typeof idx === 'number') setCurrentSlide(idx);
		}

		window.addEventListener('hashchange', applyHash);
		// apply on mount in case a hash is already present
		applyHash();
		return () => window.removeEventListener('hashchange', applyHash);
	}, []);

	return (
		<main
			role="main"
			className="App relative h-screen w-screen overflow-hidden"
			onTouchStart={handleTouchStart}
			onTouchEnd={handleTouchEnd}
		>
			{
				// Render the component for the active slide
				(() => {
					const SlideComponent = slides[currentSlide].Component;
					return (
						<SlideComponent
							onUp={() => setCurrentSlide((s) => Math.max(0, s - 1))}
							onDown={() => setCurrentSlide((s) => Math.min(slides.length - 1, s + 1))}
						/>
					);
				})()
			}
			<SlideSelector current={currentSlide} onSelect={setCurrentSlide} />
		</main>
	);
}

export default App;
