export default function TextLink({ children }) {
  return (
    <a 
      href="#" 
      className="inline-block text-dark no-underline text-[13px] tracking-cta uppercase font-normal font-serif border-b border-dark pb-[2px] hover:opacity-60 transition-opacity"
    >
      {children} <span className="tracking-normal">→</span>
    </a>
  );
}
