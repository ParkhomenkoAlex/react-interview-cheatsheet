**Browser API** — это встроенные возможности браузера, которые позволяют JavaScript взаимодействовать с браузером и устройством пользователя.

Например, с помощью Browser API можно:

- получать информацию о текущем URL;
- переходить между страницами;
- отслеживать появление элементов на экране;
- работать с геолокацией;
- получать доступ к камере и микрофону;
- работать с буфером обмена.

---

# History API

## Что такое History API?

**History API** позволяет работать с историей браузера.

Можно:

- переходить назад;
- переходить вперед;
- изменять URL без перезагрузки страницы.

---

## Назад

```javascript
history.back();
```

То же самое, что нажать кнопку "Назад" в браузере.

---

## Вперед

```javascript
history.forward();
```

---

## Перейти на несколько страниц

```javascript
history.go(-2);
```

Перейдет на две страницы назад.

```javascript
history.go(1);
```

Перейдет вперед.

---

## Изменение URL

```javascript
history.pushState({}, "", "/profile");
```

URL изменится:

```text
https://site.com/profile
```

Но страница не перезагрузится.

Это активно используется в React Router и других SPA.

---

# Location API

## Что такое Location API?

`location` содержит информацию о текущем адресе страницы.

---

## Получить URL

```javascript
console.log(location.href);
```

Например:

```text
https://example.com/users?id=5
```

---

## Получить путь

```javascript
console.log(location.pathname);
```

Результат:

```text
/users
```

---

## Получить домен

```javascript
console.log(location.hostname);
```

Результат:

```text
example.com
```

---

## Перезагрузить страницу

```javascript
location.reload();
```

---

## Перейти на другой сайт

```javascript
location.href = "https://google.com";
```

---

# Intersection Observer

## Что такое Intersection Observer?

**Intersection Observer** — это API, которое позволяет отслеживать, появился ли элемент в области видимости пользователя (viewport).

Используется вместо постоянной проверки позиции элемента при прокрутке страницы.

---

## Создание Observer

```javascript
const observer = new IntersectionObserver((entries) => {
  console.log(entries);
});
```

---

## Начать наблюдение

```javascript
const image = document.querySelector("img");

observer.observe(image);
```

Теперь Observer будет следить за изображением.

---

## Проверка появления элемента

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log("Элемент появился");
    }
  });
});

observer.observe(document.querySelector(".box"));
```

Когда элемент попадет в область видимости, в консоль выведется:

```text
Элемент появился
```

---

## Остановить наблюдение

Для одного элемента:

```javascript
observer.unobserve(image);
```

Полностью отключить Observer:

```javascript
observer.disconnect();
```

---

# Другие популярные Browser API

## Clipboard API

Работа с буфером обмена.

```javascript
navigator.clipboard.writeText("Hello");
```

---

## Geolocation API

Получение местоположения пользователя.

```javascript
navigator.geolocation.getCurrentPosition((position) => {
  console.log(position.coords.latitude);
});
```

---

## Navigator API

Информация о браузере.

```javascript
console.log(navigator.userAgent);
```

---

## Самые популярные вопросы на собеседовании

### Что такое Browser API?

Ответ:

Это встроенные возможности браузера, с помощью которых JavaScript взаимодействует с браузером и устройством пользователя.

---

### Для чего используется History API?

Ответ:

Для работы с историей браузера: переходов назад, вперед и изменения URL без перезагрузки страницы.

---

### Что делает `history.pushState()`?

Ответ:

Изменяет URL без перезагрузки страницы.

---

### Что такое `location.href`?

Ответ:

Полный URL текущей страницы.

---

### Что делает `location.reload()`?

Ответ:

Перезагружает текущую страницу.

---

### Для чего нужен Intersection Observer?

Ответ:

Для отслеживания появления или исчезновения элементов в области видимости пользователя.

---

### Где используется Intersection Observer?

Ответ:

- ленивые изображения (Lazy Loading);
- бесконечная прокрутка (Infinite Scroll);
- запуск анимаций при появлении элемента;
- отслеживание видимости рекламных блоков.

---

# Где используются?

- React Router (`history.pushState()`);
- ленивая загрузка изображений;
- бесконечная прокрутка;
- аналитика;
- работа с URL;
- получение геолокации пользователя;
- копирование текста в буфер обмена.

---

# Что сказать на собеседовании

> Browser API — это встроенные возможности браузера, которые позволяют JavaScript взаимодействовать с браузером и устройством пользователя. Часто используются `History API` для работы с историей и URL, `Location API` для получения информации о текущем адресе страницы и `Intersection Observer` для отслеживания появления элементов в области видимости.

---

# Запомнить

- ✅ Browser API — встроенные возможности браузера.
- ✅ `history.back()` — переход назад.
- ✅ `history.forward()` — переход вперед.
- ✅ `history.pushState()` изменяет URL без перезагрузки страницы.
- ✅ `location.href` — полный URL страницы.
- ✅ `location.pathname` — путь страницы.
- ✅ `location.reload()` перезагружает страницу.
- ✅ `Intersection Observer` отслеживает появление элементов в области видимости.
- ✅ `observer.observe()` начинает наблюдение.
- ✅ `observer.disconnect()` прекращает наблюдение.