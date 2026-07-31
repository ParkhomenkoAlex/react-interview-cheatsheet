**Таймеры** позволяют выполнить код:

- через определенное время;
- через равные промежутки времени;
- перед следующей перерисовкой страницы.

В JavaScript есть три основных инструмента:

- `setTimeout()`
- `setInterval()`
- `requestAnimationFrame()`

---

# setTimeout()

## Что делает setTimeout()?

`setTimeout()` выполняет функцию **один раз** через указанное количество миллисекунд.

---

## Синтаксис

```javascript
setTimeout(callback, delay);
```

- `callback` — функция, которая выполнится;
- `delay` — задержка в миллисекундах.

---

## Пример

```javascript
setTimeout(() => {
  console.log("Hello");
}, 2000);
```

Результат через 2 секунды:

```text
Hello
```

---

## Как это работает?

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 1000);

console.log("End");
```

Результат:

```text
Start
End
Timeout
```

Почему?

`setTimeout()` не блокирует выполнение программы.

После регистрации таймера код продолжает выполняться, а колбэк попадет в очередь задач и выполнится позже.

---

## Отмена setTimeout()

`setTimeout()` возвращает идентификатор таймера.

```javascript
const timerId = setTimeout(() => {
  console.log("Hello");
}, 3000);

clearTimeout(timerId);
```

После вызова `clearTimeout()` функция не выполнится.

---

# setInterval()

## Что делает setInterval()?

`setInterval()` выполняет функцию **через одинаковые промежутки времени**, пока его не остановить.

---

## Пример

```javascript
setInterval(() => {
  console.log("Tick");
}, 1000);
```

Результат:

```text
Tick
Tick
Tick
Tick
...
```

Каждую секунду.

---

## Остановка setInterval()

```javascript
const intervalId = setInterval(() => {
  console.log("Tick");
}, 1000);

clearInterval(intervalId);
```

После вызова `clearInterval()` таймер остановится.

---

## setTimeout vs setInterval

`setTimeout()`

```text
через 2 сек
↓

Hello
```

Выполнится один раз.

---

`setInterval()`

```text
через 2 сек
↓

Hello

через 2 сек
↓

Hello

через 2 сек
↓

Hello
```

Будет выполняться постоянно.

---

# requestAnimationFrame()

## Что такое requestAnimationFrame()?

`requestAnimationFrame()` запускает функцию **перед следующей перерисовкой страницы**.

Используется для:

- анимаций;
- плавного перемещения элементов;
- игр;
- Canvas.

---

## Пример

```javascript
function animate() {
  console.log("Frame");

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
```

Функция будет вызываться перед каждым новым кадром.

Обычно это около **60 раз в секунду** (если экран обновляется с частотой 60 Гц).

---

## Почему не использовать setInterval() для анимации?

Можно написать:

```javascript
setInterval(() => {
  move();
}, 16);
```

Но есть проблемы:

- интервалы могут "плавать";
- кадры могут пропускаться;
- анимация может быть менее плавной;
- таймер продолжает работать даже если вкладка неактивна.

`requestAnimationFrame()` синхронизируется с перерисовкой браузера и обычно работает эффективнее.

---

## Остановка requestAnimationFrame()

`requestAnimationFrame()` возвращает идентификатор.

```javascript
const id = requestAnimationFrame(animate);

cancelAnimationFrame(id);
```

---

# Самые популярные вопросы на собеседовании

## Чем отличается `setTimeout()` от `setInterval()`?

Ответ:

`setTimeout()` выполняется один раз.

`setInterval()` выполняется через равные промежутки времени, пока его не остановят.

---

## Что делает `clearTimeout()`?

Ответ:

Отменяет выполнение `setTimeout()`.

---

## Что делает `clearInterval()`?

Ответ:

Останавливает `setInterval()`.

---

## Что выведет код?

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");
```

Ответ:

```text
Start
End
Timeout
```

Почему?

Даже при задержке `0` колбэк не выполняется сразу. Он сначала попадает в очередь задач и будет выполнен после завершения текущего стека вызовов.

---

## Для чего нужен `requestAnimationFrame()`?

Ответ:

Для плавных анимаций и задач, связанных с перерисовкой страницы.

---

## Когда использовать `requestAnimationFrame()` вместо `setInterval()`?

Ответ:

Когда нужно обновлять интерфейс или анимацию. Он синхронизируется с частотой обновления экрана и работает эффективнее.

---

# Где используются?

- задержка выполнения кода;
- таймеры обратного отсчета;
- часы;
- автосохранение;
- анимации;
- игры;
- Canvas.

---

# Что сказать на собеседовании

> `setTimeout()` выполняет функцию один раз через указанную задержку, `setInterval()` выполняет функцию через равные промежутки времени до тех пор, пока его не остановят, а `requestAnimationFrame()` запускает функцию перед следующей перерисовкой страницы и используется для плавных анимаций. Для отмены таймеров используются `clearTimeout()`, `clearInterval()` и `cancelAnimationFrame()`.

---

# Запомнить

- ✅ `setTimeout()` выполняется один раз.
- ✅ `setInterval()` выполняется многократно.
- ✅ `clearTimeout()` отменяет `setTimeout()`.
- ✅ `clearInterval()` останавливает `setInterval()`.
- ✅ `requestAnimationFrame()` используется для анимаций.
- ✅ `cancelAnimationFrame()` отменяет `requestAnimationFrame()`.
- ✅ `setTimeout(..., 0)` не выполняется мгновенно.
- ✅ Для анимаций лучше использовать `requestAnimationFrame()`, а не `setInterval()`.