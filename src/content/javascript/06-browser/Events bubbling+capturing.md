**Событие (Event)** — это действие, которое произошло в браузере.

Например:

- клик мышью;
- нажатие клавиши;
- отправка формы;
- прокрутка страницы;
- загрузка страницы.

JavaScript может "слушать" эти события и выполнять нужный код.

---

## Добавление обработчика события

Используется метод:

```javascript
addEventListener()
```

Пример:

```javascript
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked");
});
```

После клика в консоль выведется:

```text
Button clicked
```

---

## Объект Event

Каждый обработчик получает объект события.

```javascript
button.addEventListener("click", (event) => {
  console.log(event);
});
```

Через него можно узнать:

- какой элемент вызвал событие;
- координаты мыши;
- нажатую клавишу;
- тип события;
- и многое другое.

---

## event.target

`event.target` — элемент, на котором произошло событие.

```javascript
button.addEventListener("click", (event) => {
  console.log(event.target);
});
```

Если кликнуть по кнопке:

```html
<button>Click</button>
```

Результат:

```text
<button>Click</button>
```

---

## Всплытие событий (Event Bubbling)

По умолчанию события проходят снизу вверх.

Например:

```html
<div class="parent">
  <button>Click</button>
</div>
```

```javascript
const parent = document.querySelector(".parent");
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button");
});

parent.addEventListener("click", () => {
  console.log("Parent");
});
```

Что выведется?

```text
Button
Parent
```

---

## Как работает всплытие?

Представим такую структуру:

```html
<body>
  <div>
    <button>Click</button>
  </div>
</body>
```

После клика по кнопке событие пройдет такой путь:

```text
button
   │
   ▼
div
   │
   ▼
body
   │
   ▼
document
```

Сначала обработчик выполнится на кнопке.

Потом на `div`.

Потом на `body`.

Потом на `document`.

---

## Остановка всплытия

Используется:

```javascript
event.stopPropagation();
```

Пример:

```javascript
button.addEventListener("click", (event) => {
  event.stopPropagation();

  console.log("Button");
});

parent.addEventListener("click", () => {
  console.log("Parent");
});
```

Результат:

```text
Button
```

До родителя событие уже не дойдет.

---

# Погружение событий (Event Capturing)

Кроме всплытия существует еще **погружение (Capturing)**.

В этом режиме событие проходит сверху вниз.

Чтобы включить его, нужно передать третий аргумент:

```javascript
parent.addEventListener(
  "click",
  () => {
    console.log("Parent");
  },
  true
);

button.addEventListener("click", () => {
  console.log("Button");
});
```

Результат:

```text
Parent
Button
```

---

## Как работает Capturing?

При клике по кнопке браузер сначала проходит путь сверху вниз:

```text
document
   │
   ▼
body
   │
   ▼
div
   │
   ▼
button
```

Это называется **Capturing Phase**.

После этого начинается обычное всплытие.

---

## Порядок выполнения

При клике браузер проходит три фазы:

```text
1. Capturing (сверху вниз)

document
   ↓
body
   ↓
div
   ↓
button

2. Target

button

3. Bubbling (снизу вверх)

button
   ↑
div
   ↑
body
   ↑
document
```

По умолчанию обработчики работают только на этапе **Bubbling**.

---

## preventDefault()

Иногда нужно отменить стандартное поведение браузера.

Например, запретить отправку формы.

```javascript
form.addEventListener("submit", (event) => {
  event.preventDefault();

  console.log("Form submitted");
});
```

Или запретить переход по ссылке.

```javascript
link.addEventListener("click", (event) => {
  event.preventDefault();
});
```

---

# Самые популярные вопросы на собеседовании

## Что такое событие?

Ответ:

Это действие пользователя или браузера, на которое можно подписаться через `addEventListener()`.

---

## Что такое Event Bubbling?

Ответ:

Это распространение события снизу вверх — от элемента, на котором произошло событие, к его родителям.

---

## Что такое Event Capturing?

Ответ:

Это распространение события сверху вниз — от `document` к элементу, на котором произошло событие.

---

## Что делает `stopPropagation()`?

Ответ:

Останавливает дальнейшее распространение события.

---

## Что делает `preventDefault()`?

Ответ:

Отменяет стандартное поведение браузера.

Например:

- отправку формы;
- переход по ссылке.

---

## Что такое `event.target`?

Ответ:

Это элемент, на котором произошло событие.

---

# Где используется?

- кнопки;
- формы;
- модальные окна;
- выпадающие меню;
- drag & drop;
- обработка кликов и клавиатуры.

---

# Что сказать на собеседовании

> События позволяют JavaScript реагировать на действия пользователя. Обработчики добавляются через `addEventListener()`. По умолчанию события распространяются снизу вверх (Event Bubbling), но можно включить режим Capturing, при котором событие проходит сверху вниз. Для остановки распространения используется `stopPropagation()`, а для отмены стандартного поведения браузера — `preventDefault()`.

---

# Запомнить

- ✅ Событие — это действие пользователя или браузера.
- ✅ `addEventListener()` добавляет обработчик события.
- ✅ `event.target` — элемент, на котором произошло событие.
- ✅ `preventDefault()` отменяет стандартное поведение браузера.
- ✅ `stopPropagation()` останавливает распространение события.
- ✅ **Bubbling** — событие идет снизу вверх.
- ✅ **Capturing** — событие идет сверху вниз.
- ✅ По умолчанию браузер использует **Bubbling**.