type NavProps = { onUp: () => void; onDown: () => void };

export default function Features({ onUp, onDown }: NavProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <h1>Features</h1>
      <p>Learn German vocabulary with visual aids.</p>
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
