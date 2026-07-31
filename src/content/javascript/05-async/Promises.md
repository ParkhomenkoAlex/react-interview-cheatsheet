# Promise в JavaScript

## Что такое Promise?

**Promise** — это объект, представляющий результат асинхронной операции, который станет известен **сейчас или в будущем**.

> Promise позволяет работать с асинхронным кодом без Callback Hell.

---

# Состояния Promise

Promise имеет **3 состояния**:

- **Pending** — ожидание.
- **Fulfilled** — успешно выполнен (`resolve`).
- **Rejected** — завершился с ошибкой (`reject`).

---

# Создание Promise

```javascript
const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Success");
  } else {
    reject("Error");
  }
});
```

- `resolve(value)` — успешно завершает Promise.
- `reject(error)` — завершает Promise с ошибкой.

---

# Обработка Promise

### `.then()`

Выполняется после успешного завершения Promise.

```javascript
promise.then((result) => {
  console.log(result);
});
```

---

### `.catch()`

Обрабатывает ошибки.

```javascript
promise.catch((error) => {
  console.error(error);
});
```

---

### `.finally()`

Выполняется всегда независимо от результата.

```javascript
promise.finally(() => {
  console.log("Done");
});
```

---

# Цепочка Promise

```javascript
fetch("/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error))
  .finally(() => console.log("Finished"));
```

---

# async / await

`async/await` — синтаксический сахар над Promise.

### Через Promise

```javascript
fetch("/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.error(error));
```

### Через async/await

```javascript
async function loadUsers() {
  try {
    const response = await fetch("/users");
    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}
```

---

## Разбор async / await

### 1. `async`

```javascript
async function loadUsers() {}
```

Функция, помеченная `async`, **всегда возвращает Promise**.

---

### 2. `await fetch("/users")`

```javascript
const response = await fetch("/users");
```

- `fetch()` отправляет HTTP-запрос.
- Сразу возвращает `Promise`.
- `await` приостанавливает выполнение функции, пока Promise не выполнится.
- После выполнения в `response` будет объект `Response`.

---

### 3. `await response.json()`

```javascript
const data = await response.json();
```

Метод `response.json()` также возвращает `Promise`.

После выполнения `await` в `data` попадет уже готовый JavaScript-объект.

---

### 4. Работа с данными

```javascript
console.log(data);
```

Используем полученные данные.

---

### 5. Обработка ошибок

```javascript
try {
  ...
} catch (error) {
  console.error(error);
}
```

Если любой `await` завершится ошибкой, выполнение перейдет в `catch`.

---

# Promise API (Статические методы)

## Promise.all()

Ждет выполнения **всех** Promise.

Если хотя бы один завершится ошибкой — весь `Promise.all()` перейдет в `reject`.

```javascript
const result = await Promise.all([
  fetch("/users"),
  fetch("/posts"),
]);
```

---

## Promise.allSettled()

Ждет завершения **всех** Promise независимо от результата.

```javascript
const result = await Promise.allSettled([
  promise1,
  promise2,
]);
```

Возвращает массив объектов со статусом каждого Promise.

---

## Promise.race()

Возвращает результат **первого завершившегося** Promise.

```javascript
await Promise.race([
  promise1,
  promise2,
]);
```

---

## Promise.any()

Возвращает **первый успешно выполненный** Promise.

Если все Promise завершились ошибкой — вернет ошибку.

```javascript
await Promise.any([
  promise1,
  promise2,
]);
```

---

# Частые вопросы на собеседовании

### Чем Promise лучше callback?

- Избегает Callback Hell.
- Позволяет строить цепочки (`then`).
- Удобно обрабатывать ошибки (`catch`).
- Легко использовать с `async/await`.

---

### Можно ли вызвать `resolve()` два раза?

Нет.

Promise меняет состояние только **один раз**.

---

### Что возвращает `.then()`?

Новый Promise.

Поэтому можно строить цепочки:

```javascript
promise
  .then(...)
  .then(...)
  .then(...);
```

---

### Что делает `await`?

Приостанавливает выполнение **только внутри `async`-функции**, пока Promise не выполнится.

---

### Можно ли использовать `await` без `async`?

Нет.

```javascript
async function load() {
  const data = await fetch("/users");
}
```

---

# Что запомнить

- ✅ Promise — объект для работы с асинхронным кодом.
- ✅ Состояния: `Pending` → `Fulfilled` / `Rejected`.
- ✅ `resolve()` — успешное завершение.
- ✅ `reject()` — завершение с ошибкой.
- ✅ `.then()` — обработка успешного результата.
- ✅ `.catch()` — обработка ошибок.
- ✅ `.finally()` — выполняется всегда.
- ✅ `async/await` — синтаксический сахар над Promise.
- ✅ `async` — функция всегда возвращает `Promise`.
- ✅ `await` — ждет выполнения Promise.
- ✅ `fetch()` возвращает `Promise<Response>`.
- ✅ `response.json()` тоже возвращает `Promise`.
- ✅ `Promise.all()` — ждёт все Promise, ошибка одного завершает весь вызов.
- ✅ `Promise.allSettled()` — ждёт все Promise независимо от результата.
- ✅ `Promise.race()` — возвращает первый завершившийся Promise.
- ✅ `Promise.any()` — возвращает первый успешно выполненный Promise.