'use client';
import FeedbackForm from '@/app/components/FeedbackForm';
import Footer from '@/app/components/Footer';
import { motion } from 'framer-motion';

export default function ContactsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
    >
      <div style={{display:'grid', gridTemplateColumns:'1fr 420px', gap:12}}>
        <div>
          <motion.div 
            className="card" 
            initial={{ y: 50, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h1>Контакти</h1>
            <p>Ми працюємо у будні з 9:00 до 18:00. Для термінових випадків — залиште повідомлення, ми зв'яжемось якомога швидше. Наша команда завжди готова допомогти з будь-якими IT-питаннями, від консультацій до повного супроводу.</p>

            <h3 style={{marginTop:12}}>Адреса</h3>
            <p className="small">Одеса, вул. Армейска, 18А, Україна. Ми розташовані в центрі міста для зручності клієнтів.</p>

            <h3 style={{marginTop:12}}>Телефон</h3>
            <p className="small">+380 (48) 702-90-22</p>

            <h3 style={{marginTop:12}}>Email</h3>
            <p className="small">info@help-user.ua або support@help-user.ua для технічних питань.</p>
          </motion.div>

          <motion.div 
            className="card" 
            style={{marginTop:12}} 
            initial={{ y: 50, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3>Соціальні мережі</h3>
            <p className="small">Слідкуйте за нами на Facebook, Telegram, LinkedIn для новин та порад з IT.</p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ y: -50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <FeedbackForm />
        </motion.div>
      </div>
      <Footer />
    </motion.div>
  );
}