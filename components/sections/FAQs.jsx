'use client';

import { useState } from 'react';
import ArchImg from '../ui/ArchImg';

const faqData = [
  { q: 'Do you take insurance?', a: 'Answer goes here.' },
  { q: 'What are your rates?', a: 'Answer goes here.' },
  { q: 'Do you have any openings?', a: 'Answer goes here.' },
];

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState(2); // Third item open by default

  return (
    <section className="flex w-full min-h-[600px]">
      {/* Left - Arch Image */}
      <div className="flex-none w-[42%] max-w-[42%] flex items-center justify-center px-[60px] py-[60px] box-border">
        <div className="w-[82%]">
          <ArchImg 
            src="/images/image.png" 
            alt="Dried pampas flowers" 
               width={1200}
          height={1900}
          />
        </div>
      </div>

      {/* Right - Accordion (Icon LEFT of question) */}
      <div className="flex-1 flex flex-col justify-center px-20 py-20 pl-5 box-border">
        <h2 className="m-0 mb-8 text-[52px] font-bold text-headline">
          FAQs
        </h2>

        <div className="border-t border-divider">
          {faqData.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i} className="border-b border-divider">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center gap-5 py-6 bg-transparent border-0 cursor-pointer text-left"
                >
                  {/* Icon LEFT */}
                  <span className="text-[28px] font-light text-headline min-w-[28px] text-center leading-none">
                    {isOpen ? '−' : '+'}
                  </span>
                  <span className="text-[28px] font-normal text-headline font-serif">
                    {item.q}
                  </span>
                </button>
                {isOpen && (
                  <p className="m-0 mb-5 ml-12 text-[17px] text-body leading-[1.55]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
