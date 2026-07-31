**Модуль** — это отдельный JavaScript-файл со своим кодом.

Модули позволяют:

- разделять код на части;
- повторно использовать функции и переменные;
- делать проект более понятным и поддерживаемым.

Для обмена данными между модулями используются:

- `export`
- `import`

---

# export

## Что делает export?

`export` позволяет сделать переменную, функцию или класс доступными в других файлах.

---

## Именованный экспорт (Named Export)

Например, есть файл:

```javascript
// math.js

export function sum(a, b) {
  return a + b;
}

export const PI = 3.14;
```

Теперь `sum` и `PI` можно импортировать в другом файле.

---

## Импорт именованных экспортов

```javascript
// app.js

import { sum, PI } from "./math.js";

console.log(sum(2, 3));
console.log(PI);
```

Результат:

```text
5
3.14
```

---

# Экспорт в конце файла

Можно сначала объявить переменные, а затем экспортировать их.

```javascript
function sum(a, b) {
  return a + b;
}

const PI = 3.14;

export { sum, PI };
```

---

# export default

## Что такое export default?

`export default` используется, когда модуль экспортирует **одну главную сущность**.

Например:

```javascript
// math.js

export default function sum(a, b) {
  return a + b;
}
```

---

## Импорт default-экспорта

```javascript
// app.js

import sum from "./math.js";

console.log(sum(2, 3));
```

Результат:

```text
5
```

Обрати внимание:

У default-экспорта **нет фигурных скобок**.

---

## Имя можно изменить

```javascript
// math.js

export default function sum(a, b) {
  return a + b;
}
```

Импорт:

```javascript
import calculate from "./math.js";

console.log(calculate(2, 3));
```

Результат:

```text
5
```

Имя можно выбрать любое.

---

# Разница между Named Export и Default Export

### Named Export

```javascript
export const PI = 3.14;

export function sum() {}
```

Импорт:

```javascript
import { PI, sum } from "./math.js";
```

Используются фигурные скобки.

---

### Default Export

```javascript
export default function sum() {}
```

Импорт:

```javascript
import sum from "./math.js";
```

Без фигурных скобок.

---

# Можно использовать вместе

```javascript
// math.js

export const PI = 3.14;

export function sum(a, b) {
  return a + b;
}

export default function multiply(a, b) {
  return a * b;
}
```

Импорт:

```javascript
import multiply, { PI, sum } from "./math.js";

console.log(PI);
console.log(sum(2, 3));
console.log(multiply(2, 3));
```

Результат:

```text
3.14
5
6
```

---

# Импорт всего модуля

Можно импортировать сразу все именованные экспорты.

```javascript
import * as math from "./math.js";

console.log(math.PI);
console.log(math.sum(2, 3));
```

---

# Почему используются модули?

Без модулей весь код находится в одном файле.

```text
app.js

5000 строк кода
```

Такой проект сложно поддерживать.

С модулями:

```text
math.js

auth.js

users.js

api.js

utils.js
```

Каждый файл отвечает только за свою часть приложения.

---

# Самые популярные вопросы на собеседовании

## Что такое модуль?

Ответ:

Это отдельный JavaScript-файл со своим кодом, который можно импортировать и экспортировать.

---

## Что делает `export`?

Ответ:

Делает переменную, функцию или класс доступными в других модулях.

---

## Чем отличается `export default` от `export`?

Ответ:

`export` — именованный экспорт. Их может быть несколько в одном файле.

`export default` — экспортирует одну главную сущность файла.

---

## Что выведет код?

```javascript
// math.js

export const PI = 3.14;
```

```javascript
// app.js

import { PI } from "./math.js";

console.log(PI);
```

Ответ:

```text
3.14
```

---

## Что выведет код?

```javascript
// math.js

export default function hello() {
  return "Hello";
}
```

```javascript
// app.js

import greet from "./math.js";

console.log(greet());
```

Ответ:

```text
Hello
```

Почему?

Имя при импорте `default`-экспорта можно выбрать любое.

---

# Где используются?

- React;
- Vue;
- Angular;
- Node.js;
- Vite;
- Webpack;
- любой современный JavaScript-проект.

---

# Что сказать на собеседовании

> Модули позволяют разделять код на отдельные файлы и повторно использовать его. Для экспорта используется `export` или `export default`, а для подключения — `import`. Именованные экспорты импортируются в фигурных скобках, а `default`-экспорт — без них.

---

# Запомнить

- ✅ Модуль — отдельный JavaScript-файл.
- ✅ `export` — именованный экспорт.
- ✅ `export default` — главный экспорт файла.
- ✅ Named Export импортируется в `{}`.
- ✅ Default Export импортируется без `{}`.
- ✅ В одном файле может быть много именованных экспортов, но только один `export default`.
- ✅ Модули делают код более читаемым и удобным для поддержки.