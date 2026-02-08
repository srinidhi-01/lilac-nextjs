import Image from 'next/image';

const specialties = [
  {
    title: 'Self-Esteem',
    desc: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
    img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80',
  },
  {
    title: 'Relationships',
    desc: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=500&q=80',
  },
  {
    title: 'Burnout',
    desc: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
    img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&q=80',
  },
];

export default function Specialties() {
  return (
    <section className="px-[60px] py-[100px] box-border text-center">
      <h2 className="m-0 mb-[60px] text-[52px] font-bold text-headline">
        My Specialties
      </h2>

      <div className="flex gap-6 max-w-[1400px] mx-auto">
        {specialties.map((spec, i) => (
          <div
            key={i}
            className="flex-1 bg-cardBg rounded flex flex-col text-left px-8 pt-9 pb-10"
          >
            <h3 className="m-0 mb-[18px] text-[22px] font-semibold text-headline">
              {spec.title}
            </h3>
            <p className="m-0 mb-8 text-base text-body leading-[1.6] flex-1">
              {spec.desc}
            </p>
            
            {/* Circle Image */}
            <div className="w-[240px] h-[240px] rounded-full overflow-hidden mx-auto">
              <Image
                src={spec.img}
                alt={spec.title}
                width={240}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
