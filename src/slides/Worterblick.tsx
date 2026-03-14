import hands from '../assets/landing_page_hands.png';

type NavProps = { onUp: () => void; onDown: () => void };

export default function Worterblick({ }: NavProps) {
  return (
    <section className="relative w-full h-full" role="region" aria-label="Wörterblick intro">
      <header className="absolute top-0 left-0 w-full flex items-center justify-between px-6 sm:px-12 lg:px-24 py-4 z-20">
        <div className="text-black text-2xl sm:text-3xl md:text-[3.6rem] font-black" style={{ fontFamily: 'Outfit' }}>
          Wörterblick
        </div>
        <button
          className="rounded-md bg-[#FF58C5] text-[#FFFBA2] px-4 sm:px-6 py-2 text-sm sm:text-base md:text-[1.25rem] font-semibold"
          style={{ fontFamily: 'Outfit' }}
        >
          GET IT ON GOOGLE PLAY
        </button>
      </header>

      {/* decorative blobs - hide on small screens */}
      {/* plain yellow background */}
      <div className="absolute inset-0 bg-[#FFFBA2] -z-10" />

      <div className="w-full h-full flex flex-col justify-center items-start px-6 sm:px-12 lg:px-24">
        <h1
          className="text-[#F2619C] text-5xl sm:text-6xl md:text-[5.5rem] lg:text-[7rem] font-extrabold leading-[90%] tracking-[-0.16rem]"
          style={{ fontFamily: 'Outfit' }}
        >
          <span className="block">Learn German the</span>
          <span className="block">right way — free,</span>
          <span className="block">fun, fast</span>
        </h1>
        <p className="text-black text-lg sm:text-xl md:text-3xl font-normal leading-[100%] mt-4" style={{ fontFamily: 'Outfit' }}>
          If you've stopped learning German
          <br />
          before — this app is for you.
        </p>

        <button
          className="mt-6 rounded-[0.625rem] bg-[#FF58C5] text-[#FFFBA2] text-lg sm:text-xl md:text-2xl font-semibold leading-[100%] px-6 sm:px-8 py-3"
          style={{ fontFamily: 'Outfit' }}
        >
          Learn German today!
        </button>

      </div>

      {/* large-screen decorative image */}
      <img
        src={hands}
        alt=""
        className="hidden md:block absolute right-0 bottom-0 pointer-events-none"
        style={{ width: '45%', maxWidth: '680px' }}
      />
    </section>
  );
}
