import Link from 'next/link';
import ThemeToggle from '@/components/theme-toggle';

const Header = () => {
  return (
    <header className="border-b">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link href="/" className="font-bold text-xl text-gold-light dark:text-gold-dark">
          POOMRAPEE SECURITY
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;