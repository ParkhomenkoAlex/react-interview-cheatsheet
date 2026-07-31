# React Interview Cheat Sheet

Небольшое веб-приложение со шпаргалками для подготовки к фронтенд- и React-собеседованиям. Материалы написаны в Markdown и сгруппированы по темам: JavaScript, TypeScript, React, браузер, HTML/CSS и другое.

## Возможности

- Навигация по разделам и вопросам.
- Поиск по названиям материалов.
- Рендеринг Markdown с GitHub Flavored Markdown: таблицами, списками задач и зачёркнутым текстом.
- Подсветка синтаксиса в блоках кода.
- Ленивая загрузка статей: Markdown загружается только при открытии вопроса.

## Стек

- React 19 и TypeScript
- Vite
- Radix Themes
- `react-markdown`, `remark-gfm` и `react-syntax-highlighter`

## Запуск

Нужен Node.js, совместимый с актуальной версией Vite.

```bash
npm install
npm run dev
```

После запуска Vite выведет локальный адрес приложения (обычно `http://localhost:5173`).

## Команды

```bash
# Проверить код линтером
npm run lint

# Собрать production-версию
npm run build

# Локально открыть production-сборку
npm run preview
```

## Структура проекта

```text
src/
├── components/       # Интерфейс: header, sidebar и статья
├── content/          # Исходные Markdown-материалы
├── context/          # Состояние выбранного вопроса
├── data/             # Разделы и метаданные вопросов
├── hooks/            # Пользовательские React-хуки
├── types/            # TypeScript-типы
└── utils/markdown.ts # Загрузка Markdown по slug
```

## Как добавить материал

1. Создайте Markdown-файл в подходящей папке внутри `src/content`.
2. Добавьте вопрос в соответствующий файл `src/data/*.ts`.
3. Укажите `id`, отображаемый `title` и `slug` — путь к файлу **без** расширения `.md`, относительно `src/content`.

Например, для файла `src/content/react/02-hooks/useReducer.md`:

```ts
{
  id: "useReducer",
  title: "useReducer",
  slug: "react/02-hooks/useReducer",
}
```

Проверьте результат командами `npm run lint` и `npm run build`.

## Статус

Проект развивается; материалы и их структура постепенно дополняются.
