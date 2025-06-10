
import Image from 'next/image';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
      <div className="relative w-[188px] h-[54px]"> 
        <Image
          src="/logo.png" // Assumes logo.png is in the public folder
          alt="Career Point Hub Logo" // Updated alt text
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
}
