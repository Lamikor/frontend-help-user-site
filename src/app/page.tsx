'use client';
import Link from 'next/link';
import Image from 'next/image';
import Footer from '@/app/components/Footer';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
    >
      <section className="hero">
        <div>
          <motion.div 
            className="card" 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }} 
            transition={{ duration: 0.7 }}
          >
            <Image 
              src="https://avada.website/digital-agency/wp-content/uploads/sites/160/2021/04/blog-3.jpg" 
              alt="Hero IT Company" 
              width={800} 
              height={400} 
              style={{ borderRadius: 8, marginBottom: 12 }} 
            />
            <h1>Хелп Юзер — IT-підтримка для бізнесу</h1>
            <p>Ми допомагаємо компаніям з налаштуванням інфраструктури, підтримкою користувачів та впровадженням сервісів. З нами ваш бізнес працюватиме без збоїв, а IT-команда буде звільнена від рутини.</p>
            <div style={{display:'flex', gap:10, marginTop:12}}>
              <Link href="/services"><button className="primary">Наші послуги</button></Link>
              <Link href="/contacts"><button style={{padding:'10px 14px', borderRadius:8}}>Зв'язатися</button></Link>
            </div>
          </motion.div>

          <motion.div 
            className="card" 
            style={{marginTop:18}} 
            initial={{ y: 50, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h2>Чому обирають нас</h2>
            <p>Ми — команда професіоналів з понад 10-річним досвідом. Наші клієнти цінують нас за швидкість, надійність та індивідуальний підхід. Ось ключові переваги:</p>
            <div className="services" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
              <div className="service">
                <Image src="https://www.truestarcomputers.com/assets/images/business-computer-networks-setup-and-repair-warsaw-indiana-true-star-computer-solutions-llc-1152x792.jpg" alt="Швидка підтримка" width={200} height={150} style={{ borderRadius: 8 }} />
                <strong>Швидка підтримка</strong>
                <p className="small">Реагуємо за SLA, усуваємо проблеми дистанційно та на місці. Середній час відповіді — 15 хвилин.</p>
              </div>
              <div className="service">
                <Image src="https://contessasoft.co.zw/wp-content/uploads/2021/05/portfolio-2.jpg" alt="Професійні інженери" width={200} height={150} style={{ borderRadius: 8 }} />
                <strong>Професійні інженери</strong>
                <p className="small">Команда з досвідом у мережах, системах та безпеці. Сертифіковані спеціалісти Cisco, Microsoft.</p>
              </div>
              <div className="service">
                <Image src="https://avispl.com/wp-content/uploads/2025/01/Shot46-scaled.jpg" alt="Індивідуальні рішення" width={200} height={150} style={{ borderRadius: 8 }} />
                <strong>Індивідуальні рішення</strong>
                <p className="small">Підлаштовуємося під бізнес-процеси клієнта. Розробляємо кастомні рішення для унікальних потреб.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.section 
        style={{marginTop:20}} 
        className="card" 
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <h2>Коротко про нас</h2>
        <p>Хелп Юзер — молода амбітна команда, яка надає повний спектр сервісів технічної підтримки: від консультацій до супроводу інфраструктури. Ми працюємо з клієнтами по всій Україні, допомагаючи бізнесу рости без IT-проблем. Наша місія — зробити технології простішими та доступнішими.</p>
      </motion.section>

      <Footer />
    </motion.div>
  );
}