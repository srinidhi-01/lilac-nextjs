'use client';

import { useState } from 'react';

const profData = [
  { q: 'Education', a: 'Answer goes here.' },
  { q: 'Licensure', a: 'Answer goes here.' },
  { q: 'Certifications', a: 'Answer goes here.' },
];

export default function Professional() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-profBg px-[60px] py-[100px] box-border text-center">
      <h2 className="m-0 mb-12 text-[46px] font-bold text-headline">
        My Professional Background
      </h2>

      <div className="max-w-[700px] mx-auto border-t border-divider">
        {profData.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="border-b border-divider">
              <button
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full flex items-center justify-between py-[18px] bg-transparent border-0 cursor-pointer text-left"
              >
                <span className="text-xl font-normal text-headline font-serif">
                  {item.q}
                </span>
                {/* Icon RIGHT */}
                <span className="text-[22px] font-light text-headline">
                  {isOpen ? '−' : '+'}
                </span>
              </button>
              {isOpen && (
                <p className="m-0 mb-[18px] text-base text-body leading-[1.55] text-left">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
