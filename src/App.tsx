
import React from 'react';
import './App.css';
import { SlideSelector, slides } from './SlideSelector';

function ArrowNav({ onUp, onDown }: { onUp: () => void, onDown: () => void }) {
	return (
		<div className="arrow-nav mt-8">
			<button onClick={onUp} aria-label="Previous Slide" className="text-2xl m-2">↑</button>
			<button onClick={onDown} aria-label="Next Slide" className="text-2xl m-2">↓</button>
		</div>
	);
}

function App() {
	const [currentSlide, setCurrentSlide] = React.useState(0);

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

	return (
		<div className="App relative h-screen w-screen overflow-hidden">
			<div className="w-full h-full flex flex-col justify-center items-center">
				<h1>{slides[currentSlide].title}</h1>
				<p>{slides[currentSlide].content}</p>
				<ArrowNav
					onUp={() => setCurrentSlide((s) => Math.max(0, s - 1))}
					onDown={() => setCurrentSlide((s) => Math.min(slides.length - 1, s + 1))}
				/>
			</div>
			<SlideSelector current={currentSlide} onSelect={setCurrentSlide} />
		</div>
	);
}

export default App;
