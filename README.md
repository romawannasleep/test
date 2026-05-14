# 📋 Google Forms Clone

Це копія Google Forms - сервіс для створення анкет та опитувань. Користувачі можуть створювати форми, заповнювати їх та переглядати результати.

## 🎯 Можливості

- ✅ **Створювати форми** з різними типами питань
- ✅ **Заповнювати форми** та відправляти відповіді
- ✅ **Переглядати результати** всіх відповідей на форму
- ✅ **Різні типи питань**: текст, дата, один варіант, кілька варіантів
- ✅ **Обов'язкові питання** - позначаються зірочкою

## 🏗️ Архітектура

Проект розділений на дві частини:

```
google-forms-clone/
├── apps/
│   ├── client/          # React + TypeScript + Vite
│   └── server/          # Apollo GraphQL + Node.js
├── packages/
│   └── shared-schema/   # Спільна GraphQL схема
└── package.json         # Root package.json
```

### **Клієнт** (`apps/client`)
- **Фреймворк**: React 19 з TypeScript
- **Білдер**: Vite
- **Стилізація**: Tailwind CSS v4
- **Запити**: RTK Query + GraphQL
- **Маршрутизація**: React Router

### **Сервер** (`apps/server`)
- **GraphQL**: Apollo Server
- **Мова**: TypeScript
- **Runtime**: Node.js з tsx
- **База даних**: In-Memory (тільки для демонстрації)

## 🚀 Швидкий Старт

### Передумови

Вам потрібні встановлені:
- **Node.js** 18+ ([https://nodejs.org](https://nodejs.org))
- **npm** 9+

### 1. Клонування репозиторію

```bash
git clone <repository-url>
cd google-forms-clone
```

### 2. Встановлення залежностей

```bash
npm install
```

Це встановить залежності для всіх пакетів (использует npm workspaces).

### 3. Запуск проекту в режимі розробки

```bash
npm run dev
```

Цей команда одночасно запускає:
- **Сервер**: GraphQL на `http://localhost:4000/`
- **Клієнт**: Vite Dev Server на `http://localhost:5173/`

### 4. Відкрийте браузер

Перейдіть на [http://localhost:5173/](http://localhost:5173/)

Готово! 🎉 Тепер ви можете:
- Створити нову форму (кнопка "+ Створити форму")
- Заповнити форму (кнопка "Заповнити")
- Переглянути результати (кнопка "Відповіді")

---

## 📁 Структура Проекту

### **Структура Клієнта** (`apps/client/src`)

```
src/
├── pages/
│   ├── Home.tsx           # 🏠 Список всіх форм
│   ├── CreateForm.tsx     # 📝 Створення нової форми
│   ├── FillForm.tsx       # ✍️ Заповнення форми
│   └── Responses.tsx      # 📊 Переглядання відповідей
│
├── components/
│   └── States.tsx         # Компоненти Loading/Error/Empty
│
├── hooks/
│   └── useFormBuilder.ts  # Логіка управління формою
│
├── store/
│   ├── baseApi.ts         # Конфіг для GraphQL
│   └── generatedApi.ts    # Автогенерований код запитів
│
├── utils/
│   └── notifications.ts   # Система повідомлень
│
└── App.tsx                # Головний компонент з маршрутами
```

### **Структура Сервера** (`apps/server/src`)

```
src/
├── index.ts           # Головний файл з Apollo Server
└── generated/
    └── graphql.ts     # Автогенерований код з типами
```

### **GraphQL Схема** (`packages/shared-schema`)

```
schema.graphql        # Спільна GraphQL схема для клієнта та сервера
```

---

## 🔄 Маршрути Програми

| Маршрут | Компонент | Описання |
|---------|-----------|----------|
| `/` | Home | Список усіх форм |
| `/forms/new` | CreateForm | Створення нової форми |
| `/forms/:id/fill` | FillForm | Заповнення форми |
| `/forms/:id/responses` | Responses | Переглядання результатів |

---

## 🔧 Детальна Інструкція по Налаштуванню

### Запуск Клієнта окремо

```bash
cd apps/client
npm install
npm run dev
```

Клієнт запуститься на `http://localhost:5173/`

### Запуск Сервера окремо

```bash
cd apps/server
npm install
npm run dev
```

Сервер запуститься на `http://localhost:4000/`

### Побудова для продакшену

```bash
# Побудова клієнта
cd apps/client
npm run build

# Побудова сервера (TypeScript -> JavaScript)
cd apps/server
npm run build
```

---

## 📊 Типи Даних

### **Форма**
```typescript
{
  id: string;              // Унікальний ID
  title: string;           // Назва форми
  description: string;     // Опис форми
  questions: Question[];   // Масив питань
}
```

### **Питання**
```typescript
{
  id: string;                            // Унікальний ID
  title: string;                         // Текст питання
  type: 'TEXT' | 'DATE' | 'MULTIPLE_CHOICE' | 'CHECKBOX';
  required: boolean;                     // Обов'язкове?
  options?: string[];                    // Варіанти для вибору
}
```

### **Відповідь**
```typescript
{
  id: string;                // Унікальний ID
  formId: string;            // ID форми
  answers: Answer[];         // Масив відповідей
  createdAt: string;         // Час відправки
}

// Де Answer:
{
  questionId: string;        // На яке питання
  value: string[];           // Сама відповідь (масив рядків)
}
```

---

## 🎨 Типи Питань

### **1. TEXT (Текст)**
- Користувач вводить одне рядок тексту
- Результат: один рядок в `Answer.value`

### **2. DATE (Дата)**
- Користувач вибирає дату
- Результат: дата в форматі ISO в `Answer.value`

### **3. MULTIPLE_CHOICE (Один варіант)**
- Користувач може вибрати **тільки один** варіант (radio buttons)
- Результат: один варіант в `Answer.value`

### **4. CHECKBOX (Кілька варіантів)**
- Користувач може вибрати **кілька** варіантів (checkboxes)
- Результат: масив варіантів в `Answer.value`

---

## ✅ Валідація

### **При створенні форми:**
1. Назва форми не може бути пуста
2. Форма повинна містити хоча б одне питання
3. Всі питання повинні мати текст
4. Питання з вибором повинні мати варіанти
5. Всі варіанти повинні бути заповнені

### **При заповненні форми:**
1. Всі обов'язкові питання (позначені `*`) повинні мати відповіді

---

## 🔐 Обробка помилок

Проект надає простий механізм повідомлень користувачу через `alert()`:

```typescript
import { showSuccess, showError } from '../utils/notifications';

showSuccess('Форму успішно створено!');  // ✓ Успіх
showError('Введіть назву форми');        // ✗ Помилка
```

При помилках з сервера показується повідомлення про помилку.

---

## 📦 Залежності

### **Клієнт**
- `react` - UI бібліотека
- `react-router-dom` - маршрутизація
- `@reduxjs/toolkit` - управління станом
- `@rtk-query/graphql-request-base-query` - GraphQL запити
- `graphql-request` - GraphQL клієнт
- `tailwindcss` - CSS фреймворк

### **Сервер**
- `@apollo/server` - GraphQL сервер
- `graphql` - GraphQL бібліотека

---

## 🛠️ Доступні Команди

### **Root Commands**

```bash
npm run dev                # Запуск клієнта та сервера одночасно
npm install               # Встановлення всіх залежностей
npm run build             # Побудова всіх пакетів
```

### **Клієнт Commands** (`apps/client`)

```bash
npm run dev               # Запуск Vite dev сервера
npm run build             # Побудова для продакшену
npm run lint              # Перевірка коду (ESLint)
npm run preview           # Переглядання build'у локально
npm run generate          # Генерація GraphQL кодів
```

### **Сервер Commands** (`apps/server`)

```bash
npm run dev               # Запуск сервера в режимі розробки (auto-reload)
npm run generate          # Генерація GraphQL типів
```

---

## 🐛 Вирішення Проблем

### **Сервер каже "Port 4000 already in use"**

```bash
# Завершити всі Node.js процеси
killall -9 node

# Або на Windows
taskkill /F /IM node.exe

# Потім запустити знову
npm run dev
```

### **Клієнт не бачить сервер (CORS помилка)**

Переконайтеся що:
1. Сервер запущений на `http://localhost:4000/`
2. Клієнт намагається підключитися до `http://localhost:4000`
3. Немає файрволу що блокує з'єднання

### **"Module not found" помилка**

```bash
# Переустановіть залежності
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Дальше Розробка

### Ідеї для розширення:

1. **Редагування форм** - можливість змінити вже створену форму
2. **Видалення форм** - видалити форму
3. **Видалення відповідей** - видалити конкретні відповіді
4. **Экспорт результатів** - завантажити результати як CSV/PDF
5. **Автентифікація** - користувачі та вхід
6. **Реальна база даних** - замість In-Memory (PostgreSQL, MongoDB)
7. **Спільний доступ** - посилання для заповнення форми
8. **Аналітика** - графіки та статистика відповідей

---

## 📝 Ліцензія

MIT

---

## 👨‍💻 Розробка

Проект розроблений як демонстрація знань React, GraphQL та Node.js для junior розробників.

Основні концепції:
- ✅ React компоненти та hooks
- ✅ TypeScript типізація
- ✅ GraphQL запити та mutations
- ✅ Управління станом (Redux Toolkit)
- ✅ Валідація даних
- ✅ Обробка помилок
- ✅ Tailwind CSS стилізація
- ✅ Маршрутизація

---

## 🤝 Внесок

Якщо у вас є ідеї для вдосконалення, створіть Issue або Pull Request!

---

**Версія:** 1.0.0  
**Дата:** 2026-05-14

Документація оновлена. Тепер відкрийте `http://localhost:5173/` та почніть використовувати проект! 🚀
