'use client';
import { useState } from 'react';

export default function FeedbackForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ''); 
    if (value.length > 10) return; 
    if (value && value[0] !== '0') {
      setStatus('Номер повинен починатися з 0 (наприклад, 0501234567)');
      return;
    }
    setPhone(value);
    setStatus(null); 
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (phone.length !== 10) {
      setStatus('Номер повинен містити рівно 10 цифр');
      return;
    }
    setSending(true);
    setStatus(null);

    const formattedPhone = `+38${phone}`;

    try {
      const res = await fetch('http://localhost:5000/api/messages', {  // Изменено на backend URL (для dev). В prod — замени на реальный (e.g., 'https://your-backend.com/api/messages')
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone: formattedPhone, message, botfield: '' }), // Добавлен botfield для honeypot
      });

      if (res.ok) {
        setStatus('Дякуємо! Ваше повідомлення надіслано.');
        setName(''); setEmail(''); setPhone(''); setMessage('');
      } else {
        const data = await res.json();
        setStatus(data?.error || 'Сталася помилка. Спробуйте пізніше.');
      }
    } catch (err) {
      setStatus('Сталася мережна помилка. Перевірте з\'єднання.');
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit} aria-label="Форма зворотного зв'язку">
      <h2>Зв’язатися з нами</h2>
      <p className="small">Залиште повідомлення — ми відповімо протягом робочого дня.</p>

      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Ім'я</label>
          <input id="name" type="text" value={name} onChange={(e)=>setName(e.target.value)} required aria-required="true" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$" aria-required="true" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="phone">Телефон</label>
        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: 4 }}>
          <span style={{ padding: '8px', background: '#f0f0f0' }}>+38</span>
          <input 
            id="phone" 
            type="text" 
            value={phone} 
            onChange={handlePhoneChange} 
            placeholder="0501234567" 
            maxLength={10}
            required 
            aria-required="true"
            style={{ flex: 1, border: 'none', padding: '8px' }}
          />
        </div>
      </div>
      <label htmlFor="message" style={{ display: 'block', marginBottom: 6 }}>Повідомлення</label>
      <div className="field" style={{marginBottom:12}}>
        <textarea id="message" value={message} onChange={(e)=>setMessage(e.target.value)} required aria-required="true" style={{ width: '100%', minHeight: 120 }} />
      </div>
      
      {/* Honeypot field for anti-spam */}
      <input name="botfield" type="text" value="" style={{ display: 'none' }} />

      <div style={{display:'flex', gap:8, alignItems:'center'}}>
        <button type="submit" className="primary" disabled={sending}>
          {sending ? 'Надсилаємо...' : 'Надіслати'}
        </button>
        {status && <div className={`small ${status.includes('помилка') ? 'error' : 'success'}`} role="status">{status}</div>} {/* Добавлен класс для стиля ошибки/успеха */}
      </div>
    </form>
  );
}
