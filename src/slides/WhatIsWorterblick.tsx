import img1 from '../assets/what_is_worterblick/1.png';
import img2 from '../assets/what_is_worterblick/2.png';
import img3 from '../assets/what_is_worterblick/3.png';
import img4 from '../assets/what_is_worterblick/4.png';

type NavProps = { onUp: () => void; onDown: () => void };

export default function WhatIsWorterblick({}: NavProps) {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center bg-[#F2619C]">
      <div className="px-8 w-full">
        <div className="text-center transform -translate-y-6">
          <h1
            className="text-[#FFFFF9] text-center font-extrabold text-[6rem] leading-[85%] tracking-[-0.16rem]"
            style={{ fontFamily: 'Outfit', fontStyle: 'normal' }}
          >
            Best way to study online
          </h1>

          <p
            className="text-[#FFFFF9] text-center font-medium text-[3rem] leading-[100%] mt-10"
            style={{ fontFamily: 'Outfit' }}
          >
            Learn. Understand. Use.
          </p>
        </div>

        <div className="mt-6 flex flex-row items-center justify-center gap-12">
          <img src={img1} alt="what is 1" className="w-64 h-auto object-contain" />
          <img src={img2} alt="what is 2" className="w-64 h-auto object-contain" />
          <img src={img3} alt="what is 3" className="w-64 h-auto object-contain" />
          <img src={img4} alt="what is 4" className="w-64 h-auto object-contain" />
        </div>
      </div>
    </div>
  );
}
