'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="navbar" role="navigation" aria-label="Головна навігація">
      <div className="brand">
        <div className="logo">HU</div>
        <div>
          <div style={{fontWeight:700}}>Хелп Юзер</div>
          <div style={{fontSize:12, color:'#6b7280'}}>IT-підтримка та сервіс</div>
        </div>
      </div>
      <nav className="navlinks" aria-label="Меню">
        <Link href="/" className={pathname === '/' ? 'active' : ''}>Головна</Link>
        <Link href="/about">Про компанію</Link>
        <Link href="/services">Послуги</Link>
        <Link href="/portfolio">Портфоліо</Link>
        <Link href="/contacts">Контакти</Link>
      </nav>
    </header>
  );
}
