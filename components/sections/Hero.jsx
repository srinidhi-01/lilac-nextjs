import ArchImg from '../ui/ArchImg';
import OutlineBtn from '../ui/OutlineBtn';

export default function Hero() {
  return (
    <section>
      {/* Nav */}
      <nav className="flex items-center justify-between px-[60px] py-7 box-border">
        <h1 className="m-0 text-[27px] font-normal text-dark">
          Lilac Template
        </h1>
        <div className="flex gap-11">
          {['Blog', 'Contact'].map((link) => (
            <a
              key={link}
              href="#"
              className="no-underline text-dark text-lg font-normal hover:opacity-60 transition-opacity"
            >
              {link}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Body */}
      <div className="flex items-center w-full min-h-[calc(100vh-84px)] box-border">
        {/* Left - Arch Image */}
        <div className="flex-none w-[42%] max-w-[42%] pl-14 box-border">
          <ArchImg 
            src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&q=80" 
            alt="Person holding lilac bouquet" 
          />
        </div>

        {/* Right - Copy */}
        <div className="flex-1 flex flex-col items-center text-center pr-[72px] pb-[60px]">
          <h2 className="m-0 mb-6 text-headline font-bold text-[clamp(62px,7vw,92px)] leading-[1.05] tracking-[-2px] max-w-[560px]">
            Live your life<br />in full bloom
          </h2>
          <p className="m-0 mb-9 text-lg text-body">
            Therapy for Adults in Minneapolis, MN.
          </p>
          <OutlineBtn>CONNECT WITH ME</OutlineBtn>
        </div>
      </div>
    </section>
  );
}
