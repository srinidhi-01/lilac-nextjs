import Image from 'next/image';

export default function ArchImg({ src, alt, className = "" }) {
  return (
    <div className={`w-full aspect-[3/4.2] rounded-arch overflow-hidden ${className}`}>
      <Image 
        src={src} 
        alt={alt} 
        width={900} 
        height={1260}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
