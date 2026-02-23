import hands from '../assets/landing_page_hands.png';

type NavProps = { onUp: () => void; onDown: () => void };

export default function Worterblick({  }: NavProps) {
  return (
    <>
      <header className="absolute top-0 left-0 w-full flex items-center justify-between px-24 py-6 z-20">
        <div className="text-black text-[3rem] font-black" style={{ fontFamily: 'Outfit' }}>
          Wörterblick
        </div>
        <button className="rounded-md bg-[#FF58C5] text-[#FFFBA2] px-6 py-3 text-[1.125rem] font-semibold" style={{ fontFamily: 'Outfit' }}>
          GET IT ON GOOGLE PLAY
        </button>
      </header>
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute bg-[#FFFBA2] w-240 h-240 rounded-[30rem] -bottom-64 -right-64" />
        <div className="absolute bg-[#FFFBA2] w-xl h-144 rounded-[18rem] top-20 left-20" />
      </div>

      <div className="w-full h-full flex flex-col justify-center items-start px-24">
        <h1
          className="text-[#F2619C] text-[6.5rem] font-extrabold leading-[90%] tracking-[-0.16rem]"
          style={{ fontFamily: 'Outfit' }}
        >
          <span className="block">Learn German the</span>
          <span className="block">right way — free,</span>
          <span className="block">fun, fast</span>
        </h1>
        <p className="text-black text-[2.25rem] font-normal leading-[100%] mt-6" style={{ fontFamily: 'Outfit' }}>
          If you've stopped learning German
          <br />
          before — this app is for you.
        </p>

        <button
          className="mt-8 rounded-[0.625rem] bg-[#FF58C5] text-[#FFFBA2] text-[2.25rem] font-semibold leading-[100%] px-10 py-4"
          style={{ fontFamily: 'Outfit' }}
        >
          Learn German today!
        </button>
      </div>
      <img
        src={hands}
        alt=""
        className="absolute right-0 bottom-0 pointer-events-none"
        style={{ width: '45%', maxWidth: '680px' }}
      />
    </>
  );
}
