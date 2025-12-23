'use client';
import Image from 'next/image';
import Footer from '@/app/components/Footer';
import { motion } from 'framer-motion';

export default function PortfolioPage() {
  const items = [
    { 
      title: 'Медіа-компанія', 
      desc: 'Міграція пошти та підтримка користувачів. Ми успішно перенесли понад 500 акаунтів на новий сервер без простою, забезпечивши безпеку даних.', 
      image: 'https://astral.ru/upload/iblock/9f1/6a3ldmworhnz6f56b4xell5qrlm0t7bg/Kriterii-MSP-2025.webp' 
    },
    { 
      title: 'Локальна мережа для офісу', 
      desc: 'Проектування та налаштування Wi‑Fi і комутаторів. Встановили мережу для 50+ користувачів з високою швидкістю та захистом від вторгнень.', 
      image: 'https://remoteofficetech.com/wp-content/uploads/2017/07/home-office-network-diagram.jpg' 
    },
    { 
      title: 'Хостинг та бекапи', 
      desc: 'Організація надійного зберігання даних та бекапів. Налаштували автоматичні бекапи для клієнта з щоденним відновленням, зменшивши ризик втрати даних на 99%.', 
      image: 'https://ruweb.net/static/images/articles/vpsvds-ili-virtualnyj-hosting-chto-vybrat/image1.jpeg' 
    },
    { 
      title: 'Корпоративний VPN', 
      desc: 'Впровадження безпечного віддаленого доступу для команди. Забезпечили шифрований доступ для 100+ співробітників з моніторингом.', 
      image: 'https://www.cisco.com/c/dam/en/us/support/docs/smb/wireless/CB-Wireless-Mesh/images/kmgmt-2552-tz-total-network-configuration-RV345P-CBW-web-ui-image1.png' 
    },
    { 
      title: 'Аудит безпеки для банку', 
      desc: 'Повний аудит та виправлення вразливостей. Виявили та усунули 20+ загроз, підвищивши рівень безпеки на 80%.', 
      image: 'https://ttrtechnology.com/wp-content/uploads/2024/04/Outsource-IT-Help-Desk-Services.png' 
    },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="card" 
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <h1>Портфоліо</h1>
        <p>Декілька виконаних проєктів. Ми працюємо з різними бізнесами, від малого до великого, забезпечуючи надійну IT-підтримку. Ось приклади наших успішних кейсів з детальними описами.</p>
      </motion.div>

      <div className="portfolio-grid" style={{marginTop:12, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 12}}>
        {items.map((it, i) => (
          <motion.div 
            key={i} 
            className="card" 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ delay: 0.1 * i, duration: 0.5 }}
          >
            <Image src={it.image} alt={it.title} width={300} height={200} style={{ borderRadius: 8, marginBottom: 12 }} />
            <strong>{it.title}</strong>
            <p className="small">{it.desc}</p>
          </motion.div>
        ))}
      </div>
      <Footer />
    </motion.div>
  );
}