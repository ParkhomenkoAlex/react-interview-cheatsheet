**AbortController** — это встроенный API браузера, который позволяет **отменить асинхронную операцию**.

Чаще всего используется для отмены:

- `fetch()`;
- загрузки файлов;
- долгих запросов к серверу.

---

## Зачем нужен AbortController?

Представь, пользователь открыл страницу.

Начался запрос:

```text
Получение пользователей...
```

Но пользователь сразу перешел на другую страницу.

Запрос уже не нужен.

Без отмены он всё равно продолжит выполняться, расходуя ресурсы.

`AbortController` позволяет остановить его.

---

## Создание AbortController

```javascript
const controller = new AbortController();
```

---

## Что такое signal?

У каждого `AbortController` есть свойство:

```javascript
controller.signal
```

Именно его нужно передать в `fetch()`.

```javascript
fetch(url, {
  signal: controller.signal
});
```

---

## Отмена запроса

Для отмены используется метод:

```javascript
controller.abort();
```

---

## Пример

```javascript
const controller = new AbortController();

fetch("https://jsonplaceholder.typicode.com/users", {
  signal: controller.signal
})
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error.name);
  });

controller.abort();
```

Результат:

```text
AbortError
```

---

## Как это работает?

1. Создается `AbortController`.

```javascript
const controller = new AbortController();
```

2. Его `signal` передается в `fetch()`.

```javascript
fetch(url, {
  signal: controller.signal
});
```

3. Если вызвать:

```javascript
controller.abort();
```

запрос немедленно отменится.

---

## Отмена через несколько секунд

```javascript
const controller = new AbortController();

fetch("https://jsonplaceholder.typicode.com/users", {
  signal: controller.signal
})
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error.name);
  });

setTimeout(() => {
  controller.abort();
}, 3000);
```

Если запрос не успеет завершиться за 3 секунды, он будет отменен.

---

## Как понять, что запрос отменен?

При отмене возникает ошибка:

```text
AbortError
```

Её можно проверить:

```javascript
fetch(url, {
  signal: controller.signal
})
  .catch((error) => {
    if (error.name === "AbortError") {
      console.log("Запрос отменен");
    }
  });
```

---

## Использование с async/await

```javascript
const controller = new AbortController();

async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users",
      {
        signal: controller.signal
      }
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Запрос отменен");
    }
  }
}

getUsers();
```

---

## Использование в React

Очень популярный пример — отмена запроса при размонтировании компонента.

```javascript
useEffect(() => {
  const controller = new AbortController();

  fetch("/users", {
    signal: controller.signal
  });

  return () => {
    controller.abort();
  };
}, []);
```

Если компонент удалится со страницы раньше, чем завершится запрос, он будет отменен.

---

## Самые популярные вопросы на собеседовании

### Зачем нужен AbortController?

Ответ:

Для отмены асинхронных операций, чаще всего `fetch()`.

---

### Что делает `controller.abort()`?

Ответ:

Отменяет запрос, связанный с данным `signal`.

---

### Что такое `signal`?

Ответ:

Это объект, который передается в асинхронную операцию и позволяет `AbortController` управлять её выполнением.

---

### Что произойдет после отмены запроса?

Ответ:

Promise завершится с ошибкой:

```text
AbortError
```

---

### Где чаще всего используют AbortController?

Ответ:

- `fetch()`;
- React (`useEffect`);
- отмена долгих HTTP-запросов.

---

## Что сказать на собеседовании

> `AbortController` — это встроенный API браузера для отмены асинхронных операций. Обычно он используется вместе с `fetch()`: объект `signal` передается в запрос, а метод `abort()` позволяет отменить его. При отмене возникает ошибка `AbortError`, которую можно обработать в `catch()`. В React `AbortController` часто используют в `useEffect`, чтобы отменить запрос при размонтировании компонента.

---

## Запомнить

- ✅ `AbortController` используется для отмены асинхронных операций.
- ✅ Чаще всего применяется с `fetch()`.
- ✅ В `fetch()` передается `controller.signal`.
- ✅ `controller.abort()` отменяет запрос.
- ✅ После отмены возникает ошибка `AbortError`.
- ✅ В React часто используется в `useEffect` для очистки запросов.