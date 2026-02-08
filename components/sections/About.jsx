import Image from 'next/image';
import ArchImg from '../ui/ArchImg';
import OutlineBtn from '../ui/OutlineBtn';

export default function About() {
  return (
    <section className="flex w-full relative min-h-[640px]">
      {/* Left - Text */}
      <div className="flex-none w-[55%] max-w-[55%] flex flex-col justify-center px-[60px] py-[100px] box-border">
        <h2 className="m-0 mb-7 text-[52px] font-bold text-headline leading-[1.1]">
          Hi, I&apos;m Lilac.
        </h2>
        <p className="m-0 mb-11 text-[17px] text-body leading-[1.7] max-w-[540px]">
          I&apos;m committed to providing a safe and supportive environment where 
          we can explore your thoughts, feelings, and behaviors. With empathy and 
          guidance, we&apos;ll work together to navigate the challenges life throws 
          your way.
        </p>
        <OutlineBtn>LET&apos;S CHAT</OutlineBtn>
      </div>

      {/* Right - Arch + Circle Overlap */}
      <div className="flex-none w-[45%] max-w-[45%] relative flex items-start justify-center pt-[60px]">
        <div className="w-[72%] relative z-[1]">
          <ArchImg 
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80" 
            alt="Lilac with bouquet" 
          />
        </div>

        {/* Overlapping Circle - Bottom Right */}
        <div className="absolute bottom-0 right-9 w-[260px] h-[260px] rounded-full overflow-hidden border-[6px] border-pageBg z-[2]">
          <Image
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&q=80"
            alt="White flowers"
            width={260}
            height={260}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
