'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Footer from '@/app/components/Footer';

interface TeamMember {
  name: string;
  role: string;
  desc: string;
  image: string;
}

export default function AboutPage(): JSX.Element {
  const team: TeamMember[] = [
    {
      name: 'Олексій Іванов',
      role: 'CEO',
      desc: 'Засновник компанії з 10-річним досвідом у IT-підтримці. Керує стратегією розвитку та забезпечує високу якість послуг.',
      image: 'https://d1tlrxy0mfxnyo.cloudfront.net/avatar/1018993/2cc9953b-f966-66e4-0b86-b0f8c60edeea.jpg',
    },
    {
      name: 'Марія Петрова',
      role: 'Старший інженер',
      desc: 'Спеціаліст з мереж та безпеки. Допомагає клієнтам будувати надійні інфраструктури з мінімальними ризиками.',
      image: 'https://www.kirilltigai.com/wp-content/uploads/Foto-sotrudnikov-na-belom-fone-fotograf-Kirill-Tigaj_6.jpg',
    },
    {
      name: 'Дмитро Кузнецов',
      role: 'Системний адміністратор',
      desc: 'Експерт з хмарних рішень. Налаштовує сервери та бекапи для безперебійної роботи бізнесу.',
      image: 'https://i.pinimg.com/originals/e9/33/f0/e933f06e7546b65c2e299e432d0a59af.jpg',
    },
    {
      name: 'Ольга Сидорова',
      role: 'Менеджер проєктів',
      desc: 'Забезпечує своєчасне виконання завдань. Координує команду для максимальної ефективності.',
      image: 'https://i.pinimg.com/736x/59/27/3d/59273d3e6ccddd906b58414f746b858a.jpg',
    },
    {
      name: 'Сергій Волков',
      role: 'Спеціаліст підтримки',
      desc: 'Фокус на користувачах: швидко вирішує щоденні проблеми та надає консультації.',
      image: 'https://alexanderklebe.com/wp-content/uploads/Headshot_photographer_actors_Berlin_Paul.jpg',
    },
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="container"
      >
        <motion.div
          className="card"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1>Про компанію</h1>
          <p>
            Хелп Юзер — команда спеціалістів з техпідтримки, що надає послуги для малого та
            середнього бізнесу по всій Україні. Ми орієнтовані на швидке вирішення задач і
            зручний сервіс для користувачів. Заснована у 2020 році, компанія швидко виросла
            завдяки фокусу на клієнтських потребах та інноваційних рішеннях.
          </p>

          <h2>Наша місія</h2>
          <p>
            Зменшити час простою бізнес-процесів через якісну технічну підтримку. Ми прагнемо
            зробити IT простим та доступним, дозволяючи бізнесу зосередитися на основній діяльності.
          </p>

          <h2>Команда</h2>
          <p>
            Інженери, системні адміністратори та менеджери проєктів з досвідом у корпоративних
            та хмарних рішеннях. Наша команда — це професіонали, які постійно розвиваються та
            слідкують за новими технологіями.
          </p>
        </motion.div>

        <div className="grid">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              className="card"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
            >
              <Image
                src={member.image}
                alt={member.name}
                width={250}
                height={250}
                style={{
                  borderRadius: '50%',
                  marginBottom: 12,
                  objectFit: 'cover',
                }}
              />
              <h3>{member.name}</h3>
              <p className="small" style={{ fontStyle: 'italic' }}>
                {member.role}
              </p>
              <p className="small">{member.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <Footer />
    </>
  );
}
