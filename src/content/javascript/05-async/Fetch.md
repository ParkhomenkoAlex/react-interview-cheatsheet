**Fetch API** — это встроенный браузерный API для выполнения HTTP-запросов.

Чаще всего `fetch()` используется для получения или отправки данных на сервер.

---

## Синтаксис

```javascript
fetch(url, options);
```

- `url` — адрес запроса;
- `options` — дополнительные настройки (необязательно).

---

## Простой GET-запрос

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });
```

Что происходит?

1. Отправляется запрос.
2. Сервер отвечает.
3. `response.json()` преобразует ответ в JavaScript-объект.
4. Полученные данные выводятся в консоль.

---

## Почему два `then()`?

Посмотри на код:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });
```

Первый `then()` получает объект `Response`.

```javascript
.then((response) => response.json())
```

Метод `json()` тоже асинхронный и возвращает Promise.

После его выполнения следующий `then()` получает уже готовые данные.

---

## Что такое Response?

`fetch()` не возвращает сразу данные.

Он возвращает объект:

```javascript
Response
```

Например:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    console.log(response);
  });
```

Можно увидеть:

```text
Response {
  ok: true,
  status: 200,
  headers: ...
}
```

---

## Получение JSON

Используется:

```javascript
response.json()
```

Пример:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });
```

---

## Проверка успешности запроса

У объекта `Response` есть свойство:

```javascript
response.ok
```

Если запрос успешный:

```text
true
```

Если произошла ошибка:

```text
false
```

Пример:

```javascript
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Request failed");
    }

    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error.message);
  });
```

---

## HTTP-статус

Можно получить код ответа:

```javascript
response.status
```

Например:

```text
200
404
500
```

---

## POST-запрос

Для отправки данных используется второй аргумент.

```javascript
fetch("https://jsonplaceholder.typicode.com/users", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "Alex",
    age: 25
  })
})
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });
```

---

## Fetch с async/await

Тот же пример можно записать проще.

```javascript
async function getUsers() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const data = await response.json();

  console.log(data);
}

getUsers();
```

---

## Обработка ошибок

```javascript
async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}
```

---

## Самые популярные вопросы на собеседовании

### Что возвращает `fetch()`?

Ответ:

```text
Promise<Response>
```

---

### Что делает `response.json()`?

Ответ:

Преобразует тело ответа в JavaScript-объект.

При этом `json()` тоже возвращает Promise.

---

### Почему у `fetch()` два `then()`?

Ответ:

Первый получает объект `Response`.

Второй получает результат работы `response.json()`.

---

### Что делает `response.ok`?

Ответ:

Показывает, успешно ли выполнен HTTP-запрос.

---

### Что делает `response.status`?

Ответ:

Возвращает HTTP-статус ответа.

Например:

```text
200
404
500
```

---

### Почему `fetch()` не попадает в `catch()` при ошибке 404?

Ответ:

Потому что запрос был успешно выполнен с точки зрения сети.

Сервер ответил, поэтому Promise выполнился успешно.

Нужно самостоятельно проверить:

```javascript
if (!response.ok) {
  throw new Error("Request failed");
}
```

---

## Где используется?

- получение данных с сервера;
- отправка данных;
- авторизация;
- работа с REST API;
- загрузка файлов.

---

## Что сказать на собеседовании

> `fetch()` — это встроенный браузерный API для выполнения HTTP-запросов. Он возвращает `Promise<Response>`. Чтобы получить данные, обычно вызывают `response.json()`, который также возвращает Promise. Для проверки успешности запроса используют `response.ok` или `response.status`, а ошибки сети обрабатывают через `catch()` или `try...catch` при использовании `async/await`.

---

## Запомнить

- ✅ `fetch()` возвращает `Promise<Response>`.
- ✅ `response.json()` возвращает Promise.
- ✅ Обычно используется два `then()`.
- ✅ `response.ok` показывает успешность запроса.
- ✅ `response.status` содержит HTTP-статус.
- ✅ Для отправки данных используется `method` и `body`.
- ✅ `fetch()` удобно использовать вместе с `async/await`.
- ✅ Ошибки HTTP (`404`, `500`) нужно проверять вручную через `response.ok`.