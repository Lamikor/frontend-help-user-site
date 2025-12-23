Опис проекту
Цей репозиторій містить frontend-частину веб-додатку на Next.js (React). Він фокусується на UI, включаючи форму зворотного зв'язку, яка надсилає дані на backend через API. Проект відокремлений від backend для незалежного розвитку та деплою.
Основні функції:

Форма зворотного зв'язку з валідацією (FeedbackForm.tsx).
Інтеграція з Tailwind CSS для стилів.
Fetch-запити до backend API.
SSR/CSR за допомогою Next.js.

Вимоги

Node.js (версія >= 18).
Залежності: Next.js, React, Framer Motion.

Установка

Клонуйте репозиторій:textgit clone <URL_репозиторію>
cd frontend
Встановіть залежності:textnpm install

Запуск

Для розробки: npm run dev (запуститься на http://localhost:3000).
Дляビルду: npm run build.
Для production: npm run start.

Структура папок

src/app/: Сторінки та компоненти (наприклад, globals.css для Tailwind).
src/components/: Компоненти, як FeedbackForm.tsx.
public/: Статичні файли (зображення, favicon).
package.json: Залежності (видаліть mongoose, якщо не використовується).
tsconfig.json: Конфігурація TypeScript.

Деплой

Розгорніть на Vercel (ідеально для Next.js): Підключіть репозиторій до Vercel, додайте env-змінні.
У production змініть fetch-URL у FeedbackForm.tsx на реальний backend (наприклад, через env: process.env.NEXT_PUBLIC_API_URL).

Тестування

Запустіть npm run dev, відкрийте форму, надішліть дані — перевірте, чи зберігається в MongoDB.
Якщо мережна помилка: Перевірте, чи backend запущений, CORS налаштований, URL правильний.