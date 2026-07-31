**Dynamic Import** — это способ загрузить модуль **не сразу при запуске приложения**, а только тогда, когда он действительно понадобится.

Для этого используется функция:

```javascript
import()
```

В отличие от обычного `import`, динамический импорт выполняется **во время работы программы**.

---

# Обычный import

Обычный импорт выполняется сразу после загрузки файла.

```javascript
import { sum } from "./math.js";

console.log(sum(2, 3));
```

Когда запускается приложение:

```text
1. Загружается app.js
2. Загружается math.js
3. Выполняется код
```

Даже если `sum()` никогда не будет вызвана, файл `math.js` всё равно загрузится.

---

# Dynamic Import

Теперь используем:

```javascript
import("./math.js").then((module) => {
  console.log(module.sum(2, 3));
});
```

Что происходит?

```text
1. Загружается app.js
2. math.js пока НЕ загружается
3. Выполняется import()
4. Загружается math.js
5. Выполняется код
```

Модуль загружается только в момент вызова `import()`.

---

# Почему import() возвращает Promise?

Загрузка файла занимает время.

Поэтому:

```javascript
const module = import("./math.js");
```

вернет:

```text
Promise
```

Именно поэтому обычно используют:

```javascript
import("./math.js")
  .then((module) => {
    console.log(module);
  });
```

или `async/await`.

---

# Использование с async/await

```javascript
async function loadModule() {
  const module = await import("./math.js");

  console.log(module.sum(2, 3));
}

loadModule();
```

Результат:

```text
5
```

---

# Что возвращает import()?

Представим файл:

```javascript
// math.js

export const PI = 3.14;

export function sum(a, b) {
  return a + b;
}
```

Теперь:

```javascript
const module = await import("./math.js");

console.log(module);
```

Получим объект:

```javascript
{
  PI: 3.14,
  sum: function
}
```

Можно обратиться к экспортам:

```javascript
console.log(module.PI);

console.log(module.sum(2, 3));
```

---

# Dynamic Import и export default

Если модуль экспортирует значение через `default`:

```javascript
// math.js

export default function sum(a, b) {
  return a + b;
}
```

То обращаться нужно через свойство `default`.

```javascript
const module = await import("./math.js");

console.log(module.default(2, 3));
```

Результат:

```text
5
```

---

# Когда используют Dynamic Import?

Например, есть страница администратора.

Не всем пользователям она нужна.

Вместо загрузки всего кода сразу можно загрузить его только при открытии страницы.

```javascript
button.addEventListener("click", async () => {
  const admin = await import("./admin.js");

  admin.openPanel();
});
```

До нажатия кнопки файл `admin.js` вообще не загружается.

---

# Преимущества

- уменьшает размер начальной загрузки;
- ускоряет запуск приложения;
- позволяет загружать код только при необходимости;
- используется для **ленивой загрузки (Lazy Loading)**.

---

# Самые популярные вопросы на собеседовании

## Что такое Dynamic Import?

Ответ:

Это способ загрузить JavaScript-модуль во время выполнения программы с помощью `import()`.

---

## Чем отличается `import` от `import()`?

Ответ:

Обычный `import` загружает модуль сразу при запуске приложения.

`import()` загружает модуль только в момент вызова.

---

## Что возвращает `import()`?

Ответ:

```text
Promise
```

После выполнения Promise возвращает объект с экспортами модуля.

---

## Как получить `default`-экспорт?

Ответ:

Через свойство `default`.

```javascript
const module = await import("./math.js");

module.default();
```

---

## Где используется Dynamic Import?

Ответ:

- Lazy Loading;
- React (`React.lazy()`);
- загрузка больших библиотек;
- страницы администратора;
- редкие функции приложения.

---

# Что сказать на собеседовании

> `import()` позволяет динамически загружать модули во время выполнения программы. В отличие от обычного `import`, модуль загружается только в момент вызова функции. `import()` возвращает Promise, поэтому его обычно используют с `then()` или `async/await`. Dynamic Import помогает уменьшить размер начального бандла и ускорить загрузку приложения.

---

# Запомнить

- ✅ `import` — статический импорт, выполняется при загрузке модуля.
- ✅ `import()` — динамический импорт, выполняется во время работы программы.
- ✅ `import()` возвращает `Promise`.
- ✅ Для `default`-экспорта используется `module.default`.
- ✅ Dynamic Import применяется для Lazy Loading и оптимизации загрузки приложения.