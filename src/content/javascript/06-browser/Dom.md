**DOM (Document Object Model)** — это объектное представление HTML-документа.

После загрузки страницы браузер преобразует HTML в дерево объектов, с которыми JavaScript может работать.

С помощью DOM можно:

- изменять текст;
- изменять стили;
- создавать элементы;
- удалять элементы;
- реагировать на действия пользователя.

---

## Как выглядит DOM?

Например, есть HTML:

```html
<body>
  <h1>Hello</h1>

  <button>Click</button>
</body>
```

Браузер превращает его в дерево:

```text
Document
│
└── html
    │
    ├── head
    │
    └── body
        │
        ├── h1
        │
        └── button
```

Каждый HTML-тег становится объектом.

---

## Получение элемента

Самый популярный способ:

```javascript
document.querySelector();
```

Пример:

```javascript
const title = document.querySelector("h1");
```

Можно искать по:

CSS-селектору

```javascript
document.querySelector(".title");

document.querySelector("#app");

document.querySelector("button");
```

---

## Получение нескольких элементов

```javascript
const buttons = document.querySelectorAll("button");
```

Результат:

```text
NodeList
```

---

## Изменение текста

Используется:

```javascript
textContent
```

Пример:

```javascript
const title = document.querySelector("h1");

title.textContent = "Hello JavaScript!";
```

До:

```html
<h1>Hello</h1>
```

После:

```html
<h1>Hello JavaScript!</h1>
```

---

## Изменение HTML

Используется:

```javascript
innerHTML
```

Пример:

```javascript
const app = document.querySelector("#app");

app.innerHTML = "<h2>New title</h2>";
```

После:

```html
<div id="app">
  <h2>New title</h2>
</div>
```

⚠️ Не вставляйте в `innerHTML` непроверенные данные пользователя — это может привести к XSS-атакам.

---

## Изменение атрибутов

```javascript
const image = document.querySelector("img");

image.setAttribute("src", "photo.jpg");
```

Получить атрибут:

```javascript
image.getAttribute("src");
```

Удалить атрибут:

```javascript
image.removeAttribute("src");
```

---

## Работа с классами

Добавить класс:

```javascript
element.classList.add("active");
```

Удалить:

```javascript
element.classList.remove("active");
```

Переключить:

```javascript
element.classList.toggle("active");
```

Проверить:

```javascript
element.classList.contains("active");
```

---

## Изменение стилей

```javascript
const button = document.querySelector("button");

button.style.backgroundColor = "red";
button.style.color = "white";
```

---

## Создание элемента

```javascript
const paragraph = document.createElement("p");

paragraph.textContent = "Hello!";
```

Пока элемент существует только в памяти.

---

## Добавление элемента

```javascript
document.body.append(paragraph);
```

После этого он появится на странице.

---

## Удаление элемента

```javascript
const button = document.querySelector("button");

button.remove();
```

---

## Навигация по DOM

Получить родителя:

```javascript
element.parentElement;
```

Получить первого ребенка:

```javascript
element.firstElementChild;
```

Получить последнего ребенка:

```javascript
element.lastElementChild;
```

Получить следующий элемент:

```javascript
element.nextElementSibling;
```

Получить предыдущий элемент:

```javascript
element.previousElementSibling;
```

---

## Самые популярные вопросы на собеседовании

### Что такое DOM?

Ответ:

DOM — это объектное представление HTML-документа, которое позволяет JavaScript изменять содержимое и структуру страницы.

---

### Чем отличается `querySelector()` от `querySelectorAll()`?

Ответ:

`querySelector()` возвращает **первый найденный элемент**.

```javascript
document.querySelector(".item");
```

`querySelectorAll()` возвращает **NodeList** со всеми найденными элементами.

```javascript
document.querySelectorAll(".item");
```

---

### Чем отличается `textContent` от `innerHTML`?

Ответ:

`textContent` изменяет только текст.

```javascript
element.textContent = "<h1>Hello</h1>";
```

На странице появится:

```text
<h1>Hello</h1>
```

`innerHTML` вставляет HTML-разметку.

```javascript
element.innerHTML = "<h1>Hello</h1>";
```

На странице появится настоящий заголовок:

```html
<h1>Hello</h1>
```

---

### Как создать новый элемент?

Ответ:

```javascript
const div = document.createElement("div");

document.body.append(div);
```

---

### Как удалить элемент?

Ответ:

```javascript
element.remove();
```

---

## Где используется?

- изменение страницы;
- создание динамического интерфейса;
- формы;
- модальные окна;
- работа с событиями;
- анимации.

---

## Что сказать на собеседовании

> DOM (Document Object Model) — это объектное представление HTML-документа, которое создается браузером после загрузки страницы. JavaScript может получать элементы через `querySelector()`, изменять их содержимое, стили, атрибуты, создавать новые элементы и удалять существующие.

---

## Запомнить

- ✅ DOM — объектное представление HTML.
- ✅ Каждый HTML-тег становится объектом.
- ✅ `querySelector()` — первый найденный элемент.
- ✅ `querySelectorAll()` — все найденные элементы (`NodeList`).
- ✅ `textContent` изменяет текст.
- ✅ `innerHTML` вставляет HTML.
- ✅ `createElement()` создает элемент.
- ✅ `append()` добавляет элемент в DOM.
- ✅ `remove()` удаляет элемент.
- ✅ `classList` используется для работы с CSS-классами.