type NavProps = { onUp: () => void; onDown: () => void };

export default function GetStarted({ onUp, onDown }: NavProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <h1>Get Started</h1>
      <p>Sign up to begin your journey.</p>
      <div className="arrow-nav mt-8">
        <button onClick={onUp} aria-label="Previous Slide" className="text-2xl m-2">
          ↑
        </button>
        <button onClick={onDown} aria-label="Next Slide" className="text-2xl m-2">
          ↓
        </button>
      </div>
    </div>
  );
}
