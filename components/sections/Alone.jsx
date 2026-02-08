import Image from 'next/image';
import TextLink from '../ui/TextLink';

const concerns = [
  'Persistent feelings of sadness or hopelessness',
  'Trouble focusing or making decisions',
  'Difficulty maintaining relationships',
  'Feeling constantly exhausted or unmotivated',
  'A pervasive sense of being overwhelmed',
];

export default function Alone() {
  return (
    <>
      {/* 50/50 Split */}
      <section className="flex w-full">
        {/* Left - Full Bleed Portrait */}
        <div className="flex-none w-1/2 max-w-[50%] min-h-[660px]">
          <Image
            src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80"
            alt="Woman sitting peacefully"
            width={800}
            height={1000}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right - Lavender Panel */}
        <div className="flex-none w-1/2 max-w-[50%] bg-lavender flex flex-col justify-center px-16 py-[72px] box-border">
          <h2 className="m-0 mb-7 text-[46px] font-bold text-headline leading-[1.15]">
            You don&apos;t have to do this all <em className="italic">alone.</em>
          </h2>
          <p className="m-0 mb-[22px] text-[17px] text-headline leading-[1.6]">
            If you are facing any of these, there&apos;s hope:
          </p>
          
          <ul className="m-0 mb-[26px] pl-[22px] list-disc text-headline">
            {concerns.map((concern, i) => (
              <li key={i} className="text-lg mb-[14px] leading-[1.5]">
                {concern}
              </li>
            ))}
          </ul>

          <p className="m-0 text-[17px] text-headline leading-[1.6]">
            With empathy and guidance, we&apos;ll work together to navigate the 
            challenges life throws your way.
          </p>
        </div>
      </section>

      {/* WORK WITH ME Strip - Cream BG, Right-Aligned */}
      <div className="bg-pageBg px-[60px] py-6 box-border flex justify-end border-t border-divider">
        <TextLink>WORK WITH ME</TextLink>
      </div>
    </>
  );
}
