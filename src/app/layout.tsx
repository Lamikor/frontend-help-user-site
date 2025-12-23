import './globals.css';
import Navbar from './components/Navbar';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Хелп Юзер — ІТ-підтримка та послуги',
  description: 'Хелп Юзер — підтримка користувачів, налаштування систем, супровід проєктів.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
