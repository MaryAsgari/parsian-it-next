import Link from 'next/link';

interface Props {
  href?: string;
  label?: string;
  className?: string;
}

export default function ContactButton({ href = '#contact', label = 'Contact Me', className = '' }: Props) {
  return (
    <Link
      href={href}
      className={`jack-contact-btn inline-block rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
    >
      {label}
    </Link>
  );
}
