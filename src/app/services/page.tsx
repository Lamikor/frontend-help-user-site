'use client';
import Image from 'next/image';
import Footer from '@/app/components/Footer';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  const services = [
    { 
      title: 'Технічна підтримка 24/7', 
      desc: 'Віддалена та виїзна допомога для користувачів та серверів. Ми забезпечуємо швидке реагування на інциденти, мінімізуючи простої бізнесу.', 
      price: 'Від 500 грн/місяць за користувача', 
      image: 'https://ttrtechnology.com/wp-content/uploads/2024/04/Outsource-IT-Help-Desk-Services.png' 
    },
    { 
      title: 'Мережі та безпека', 
      desc: 'Проектування та налаштування мереж, фаєрволи, VPN, аудит безпеки. Захищаємо вашу інфраструктуру від кіберзагроз з використанням сучасних інструментів.', 
      price: 'Від 2000 грн за проект', 
      image: 'https://www.cisco.com/c/dam/en/us/support/docs/smb/wireless/CB-Wireless-Mesh/images/kmgmt-2552-tz-total-network-configuration-RV345P-CBW-web-ui-image1.png' 
    },
    { 
      title: 'Супровід серверів та хмар', 
      desc: 'Адміністрування Linux/Windows, налаштування бекапів та моніторингу. Ми оптимізуємо ваші сервери для максимальної продуктивності та надійності.', 
      price: 'Від 1000 грн/місяць за сервер', 
      image: 'https://www.tecmint.com/wp-content/uploads/2025/01/Cloud-Storage.webp' 
    },
    { 
      title: 'Консультації та аудит', 
      desc: 'Повний аналіз IT-інфраструктури з рекомендаціями. Допомагаємо оптимізувати витрати та підвищити ефективність.', 
      price: 'Від 1500 грн за аудит', 
      image: 'https://makroit.com/image/services/TechnicalSupport2.png' 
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
        <h1>Послуги</h1>
        <p>Ми пропонуємо комплексну підтримку ІТ інфраструктури для бізнесу. Наші послуги адаптовані для компаній будь-якого розміру, з фокусом на надійність та ефективність. Ось детальний огляд з цінами.</p>
      </motion.div>

      <div style={{display:'grid', gap:12, marginTop:12}}>
        {services.map((svc, i) => (
          <motion.div 
            key={i} 
            className="card" 
            initial={{ x: -50, opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }} 
            transition={{ delay: 0.1 * i, duration: 0.5 }}
          >
            <Image src={svc.image} alt={svc.title} width={200} height={150} style={{ borderRadius: 8, marginBottom: 12 }} />
            <h3>{svc.title}</h3>
            <p className="small">{svc.desc}</p>
            <p className="small" style={{ fontWeight: 'bold', color: '#0070f3' }}>{svc.price}</p>
          </motion.div>
        ))}
      </div>
      <Footer />
    </motion.div>
  );
}