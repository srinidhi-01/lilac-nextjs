export default function Footer() {
  return (
    <footer>
      {/* 3-Column Main Footer */}
      <div className="flex px-[60px] pt-[72px] pb-14 box-border bg-pageBg">
        {/* Col 1 - Brand + Contact */}
        <div className="flex-[2]">
          <h3 className="m-0 mb-6 text-[30px] font-normal text-headline">
            Lilac Template
          </h3>
          <p className="m-0 mb-1 text-base text-body leading-[1.6]">
            123 Example Road
          </p>
          <p className="m-0 mb-[22px] text-base text-body leading-[1.6]">
            Minneapolis, MN
          </p>
          <p className="m-0 mb-1">
            <a href="#" className="text-dark text-base underline hover:opacity-60">
              email@example.com
            </a>
          </p>
          <p className="m-0">
            <a href="#" className="text-dark text-base underline hover:opacity-60">
              (555) 555-5555
            </a>
          </p>
        </div>

        {/* Col 2 - Hours */}
        <div className="flex-1 pl-20">
          <h4 className="m-0 mb-[18px] text-[22px] font-semibold text-headline">
            Hours
          </h4>
          <p className="m-0 mb-1 text-base text-body">Monday – Friday</p>
          <p className="m-0 text-base text-body">10am – 6pm</p>
        </div>

        {/* Col 3 - Find Links */}
        <div className="flex-1">
          <h4 className="m-0 mb-[18px] text-[22px] font-semibold text-headline">
            Find
          </h4>
          {['Home', 'Contact', 'Blog'].map((link) => (
            <p key={link} className="m-0 mb-[6px]">
              <a href="#" className="text-dark text-base underline hover:opacity-60">
                {link}
              </a>
            </p>
          ))}
        </div>
      </div>

      {/* Legal Bar */}
      <div className="bg-profBg px-[60px] py-[22px] box-border flex flex-col items-center gap-2">
        <div className="flex gap-7 flex-wrap justify-center">
          {[
            'Privacy & Cookies Policy',
            'Good Faith Estimate',
            'Website Terms & Conditions',
            'Disclaimer',
          ].map((link) => (
            <a
              key={link}
              href="#"
              className="text-dark text-sm underline hover:opacity-60"
            >
              {link}
            </a>
          ))}
        </div>
        <p className="m-0 text-sm text-body">
          Website Template Credits:{' '}
          <a href="#" className="text-dark underline hover:opacity-60">
            Go Bloom Creative
          </a>
        </p>
      </div>
    </footer>
  );
}
