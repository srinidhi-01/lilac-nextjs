import OutlineBtn from '../ui/OutlineBtn';

export default function CTA() {
  return (
    <section className="bg-olive px-[60px] py-[100px] box-border text-center flex flex-col items-center">
      <h2 className="m-0 mb-7 text-[52px] font-bold text-white leading-[1.1]">
        Get started today.
      </h2>
      <p className="m-0 mb-12 text-lg text-white leading-[1.7] max-w-[580px]">
        Ready to take the first step towards a happier, healthier you?<br />
        Contact me to book your first session. I look forward to starting this<br />
        therapeutic journey with you.
      </p>
      <OutlineBtn light={true}>GET IN TOUCH</OutlineBtn>
    </section>
  );
}
