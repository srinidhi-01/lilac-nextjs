import Image from 'next/image';
import TextLink from '../ui/TextLink';

export default function Fulfilling() {
  return (
    <section className="flex w-full">
      {/* Left - Text Column */}
      <div className="flex-none w-1/2 max-w-[50%] flex flex-col justify-center px-[60px] py-20 box-border">
        <h2 className="m-0 mb-7 text-[46px] font-bold text-headline leading-[1.1]">
          Live a fulfilling life.
        </h2>
        <p className="m-0 mb-[18px] text-[17px] text-body leading-[1.6]">
          Life can be challenging—especially when you&apos;re trying to balance 
          your personal and professional life.
        </p>
        <p className="m-0 text-[17px] text-body leading-[1.6]">
          It&apos;s easy to feel like you&apos;re alone in facing these challenges, 
          but I want you to know that I&apos;m here to help.
        </p>
        
        {/* Rule + Link */}
        <div className="mt-14 border-t border-divider pt-[22px]">
          <TextLink>GET IN TOUCH</TextLink>
        </div>
      </div>

      {/* Right - Full Bleed Image */}
      <div className="flex-none w-1/2 max-w-[50%] min-h-[540px]">
        <Image
          src="/images/image1.png"
          alt="Lifestyle flat-lay with coffee, hat, and notebook"
          width={1200}
          height={900}
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
