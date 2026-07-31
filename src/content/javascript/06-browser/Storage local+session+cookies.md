Браузер позволяет сохранять данные на компьютере пользователя.

Самые популярные способы хранения данных:

- `localStorage`
- `sessionStorage`
- `Cookies`

Они отличаются временем хранения, объемом памяти и способом использования.

---

# localStorage

## Что такое localStorage?

**localStorage** — это хранилище данных, которые сохраняются **даже после закрытия браузера**.

Пока данные не удалить вручную, они останутся.

---

## Сохранение данных

Используется метод:

```javascript
localStorage.setItem("theme", "dark");
```

Что произойдет?

В хранилище появится запись:

```text
theme → dark
```

---

## Получение данных

```javascript
const theme = localStorage.getItem("theme");

console.log(theme);
```

Результат:

```text
dark
```

---

## Удаление данных

Удалить одно значение:

```javascript
localStorage.removeItem("theme");
```

Очистить всё хранилище:

```javascript
localStorage.clear();
```

---

## Пример использования

```javascript
localStorage.setItem("username", "Alex");

const username = localStorage.getItem("username");

console.log(username);
```

Результат:

```text
Alex
```

---

# sessionStorage

## Что такое sessionStorage?

`sessionStorage` работает почти так же, как `localStorage`.

Главное отличие:

> Данные удаляются после закрытия вкладки браузера.

---

## Сохранение данных

```javascript
sessionStorage.setItem("token", "12345");
```

---

## Получение данных

```javascript
const token = sessionStorage.getItem("token");

console.log(token);
```

Результат:

```text
12345
```

---

## Когда очищается?

Пока вкладка открыта:

```text
sessionStorage
↓

данные существуют
```

После закрытия вкладки:

```text
sessionStorage
↓

данные удаляются
```

---

# Cookies

## Что такое Cookies?

**Cookies** — это небольшие данные, которые браузер хранит и автоматически отправляет серверу при каждом HTTP-запросе.

Обычно используются для:

- авторизации;
- хранения идентификатора сессии;
- пользовательских настроек;
- аналитики.

---

## Создание Cookie

```javascript
document.cookie = "theme=dark";
```

Теперь браузер хранит:

```text
theme=dark
```

---

## Создание Cookie со сроком действия

```javascript
document.cookie =
  "theme=dark; max-age=3600";
```

Cookie будет храниться один час.

---

## Получение Cookies

```javascript
console.log(document.cookie);
```

Результат:

```text
theme=dark
```

Если Cookies несколько:

```text
theme=dark; language=ru
```

---

# Что можно хранить?

Например:

```javascript
localStorage.setItem("theme", "dark");

sessionStorage.setItem("page", "home");

document.cookie = "language=ru";
```

---

# Что можно хранить только строкой?

И `localStorage`, и `sessionStorage` хранят **только строки**.

Например:

```javascript
const user = {
  name: "Alex",
  age: 25
};

localStorage.setItem("user", JSON.stringify(user));
```

Получение:

```javascript
const user = JSON.parse(
  localStorage.getItem("user")
);

console.log(user.name);
```

Результат:

```text
Alex
```

---

# Отличия

| localStorage | sessionStorage | Cookies |
|--------------|----------------|----------|
| Хранится после закрытия браузера | Хранится до закрытия вкладки | Срок хранения задается вручную |
| До ~5–10 МБ | До ~5 МБ | Около 4 КБ |
| Не отправляется на сервер автоматически | Не отправляется на сервер автоматически | Автоматически отправляется серверу с каждым запросом |
| Используется для хранения данных приложения | Используется для временных данных | Используется для авторизации и сессий |

---

# Когда что использовать?

### localStorage

Подходит для:

- темы сайта;
- языка;
- настроек пользователя;
- корзины интернет-магазина.

---

### sessionStorage

Подходит для:

- временных данных;
- информации только для текущей вкладки;
- многошаговых форм.

---

### Cookies

Подходят для:

- авторизации;
- хранения идентификатора сессии;
- настроек, которые нужны серверу.

---

# Самые популярные вопросы на собеседовании

## Чем отличается localStorage от sessionStorage?

Ответ:

`localStorage` хранит данные постоянно.

`sessionStorage` удаляет их после закрытия вкладки.

---

## Чем Cookies отличаются от localStorage?

Ответ:

Cookies автоматически отправляются серверу при каждом HTTP-запросе.

`localStorage` хранится только в браузере.

---

## Что можно хранить в localStorage?

Ответ:

Только строки.

Для объектов используют:

```javascript
JSON.stringify(object);
```

и

```javascript
JSON.parse(string);
```

---

## Что выведет код?

```javascript
localStorage.setItem("age", 25);

console.log(localStorage.getItem("age"));
```

Ответ:

```text
25
```

Почему?

Потому что значение сохраняется как строка.

---

## Что выведет код?

```javascript
const user = {
  name: "Alex"
};

localStorage.setItem(
  "user",
  JSON.stringify(user)
);

const result = JSON.parse(
  localStorage.getItem("user")
);

console.log(result.name);
```

Ответ:

```text
Alex
```

---

# Где используется?

- авторизация;
- сохранение темы сайта;
- язык интерфейса;
- корзина интернет-магазина;
- пользовательские настройки;
- временные данные между страницами.

---

# Что сказать на собеседовании

> `localStorage`, `sessionStorage` и Cookies — это способы хранения данных в браузере. `localStorage` хранит данные бессрочно, `sessionStorage` — до закрытия вкладки, а Cookies автоматически отправляются на сервер при каждом HTTP-запросе. `localStorage` и `sessionStorage` хранят только строки, поэтому объекты обычно сохраняют через `JSON.stringify()` и восстанавливают с помощью `JSON.parse()`.

---

# Запомнить

- ✅ `localStorage` хранит данные после закрытия браузера.
- ✅ `sessionStorage` очищается после закрытия вкладки.
- ✅ Cookies автоматически отправляются серверу.
- ✅ `localStorage` и `sessionStorage` хранят только строки.
- ✅ Для объектов используются `JSON.stringify()` и `JSON.parse()`.
- ✅ Cookies чаще используют для авторизации и хранения сессий.