import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer" style={{ marginTop: 40, padding: '20px 0', borderTop: '1px solid #ccc', textAlign: 'center' }}>
      © {new Date().getFullYear()} Хелп Юзер — Підтримка користувачів · 
      <Link href="/contacts">Контакти</Link> · 
      <Link href="/privacy">Політика конфіденційності</Link>
      <p className="small">Ми надаємо якісну IT-підтримку для бізнесу в Україні. Зв'яжіться з нами для консультації.</p>
    </footer>
  );
}