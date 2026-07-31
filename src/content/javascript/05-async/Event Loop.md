# Event Loop в JavaScript

## Что такое Event Loop?

**Event Loop** — это механизм, который позволяет JavaScript выполнять асинхронный код, несмотря на то, что сам JavaScript **однопоточный (Single Threaded)** механізм, що робить JS однопоточним і асинхронним.

> Event Loop следит за стеком вызовов (Call Stack) и очередями задач (Task Queue, Microtask Queue) и определяет, когда можно выполнить следующую задачу.

---

# Как работает JavaScript?

JavaScript состоит из нескольких основных частей:

```
            JavaScript Runtime

      ┌─────────────────────────┐
      │      Call Stack         │
      └──────────┬──────────────┘
                 │
         Event Loop
                 │
      ┌──────────┴──────────┐
      │                     │
Microtask Queue      Task Queue (Macrotask)
(Promise)          (setTimeout)
```

---

# Call Stack

**Call Stack** — стек вызовов функций.

Когда вызывается функция, она помещается в стек.

```javascript
function first() {
  console.log("First");
}

function second() {
  first();
}

second();
```

Стек:

```
second()
↓
first()
↓
console.log()
```

После завершения функции удаляются из стека.

---

# Web APIs

Такие функции как

- `setTimeout`
- `fetch`
- DOM Events

не выполняются самим JavaScript.
Они передаются браузеру (Web APIs).
Например:

```javascript
setTimeout(() => {
  console.log("Hello");
}, 1000);
```

Происходит следующее:
1. Колбэк передается в Web API.
2. Через 1 секунду он попадает в очередь задач.
3. Event Loop дождется освобождения стека и выполнит его.
---

# Task Queue (Macrotask Queue)

Сюда попадают:
- `setTimeout`
- `setInterval`
- DOM Events
- `setImmediate` (Node.js)

Пример:
```javascript
console.log(1);

setTimeout(() => {
  console.log(2);
}, 0);

console.log(3);
```
Вывод:
```text
1
3
2
```
Почему?

```
console.log(1)
↓
setTimeout отправляется в Web API
↓
console.log(3)
↓
Call Stack пустой
↓
Event Loop берет задачу из Task Queue
↓
console.log(2)
```

---

# Microtask Queue

Сюда попадают:

- Promise (`then`, `catch`, `finally`)
- `queueMicrotask`
- `MutationObserver`

Пример:

```javascript
console.log(1);

Promise.resolve().then(() => {
  console.log(2);
});

console.log(3);
```

Вывод:

```text
1
3
2
```

---

# Что выполнится первым?

```javascript
console.log(1);

setTimeout(() => console.log(2), 0);

Promise.resolve().then(() => console.log(3));

console.log(4);
```

Ответ:
```text
1
4
3
2
```

Почему?

```
Call Stack
↓
1
↓
setTimeout → Task Queue
↓
Promise → Microtask Queue
↓
4
↓
Call Stack пуст
↓
Microtask Queue
↓
3
↓
Task Queue
↓
2
```

---

# Приоритет очередей

```
1. Виконується весь синхронний код (Call Stack).

2. Коли Call Stack порожній —
   виконуються ВСІ microtasks.

3. Потім браузер може зробити render.

4. Потім виконується ОДИН macrotask.

5. Після нього знову виконуються ВСІ microtasks.

6. Цикл повторюється.
```

Сначала всегда выполняются **все микрозадачи**, и только потом берутся задачи из обычной очереди.

---


# Разбор популярного вопроса

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
```

Вывод:

```text
A
D
C
B
```

---

# Почему `setTimeout(..., 0)` не выполняется сразу?

```javascript
setTimeout(() => {
  console.log("Hello");
}, 0);
```

`0` означает **минимальную задержку**, а не мгновенное выполнение.

Колбэк попадет в Task Queue и выполнится **только после освобождения Call Stack** и выполнения всех микрозадач.

---

# Event Loop по шагам

```
1. Выполнить весь синхронный код.

↓

2. Очистить Microtask Queue.

↓

3. Выполнить одну задачу из Task Queue.

↓

4. Снова очистить Microtask Queue.

↓

5. Повторять цикл.
```

---

# Частые вопросы на собеседовании

### JavaScript многопоточный?

Нет.

JavaScript — **однопоточный**.

Асинхронность обеспечивают:

- Web APIs (браузер)
- Event Loop
- Очереди задач

---

### Что имеет больший приоритет?

Promise.

```javascript
Promise.resolve().then(...)
```

выполнится раньше, чем

```javascript
setTimeout(..., 0)
```

---

### Что такое Microtask Queue?

Очередь задач с высоким приоритетом.

Туда попадают:

- Promise
- `queueMicrotask()`
- `MutationObserver`

---

### Что такое Task Queue?

Очередь обычных задач.

Туда попадают:

- `setTimeout`
- `setInterval`
- DOM Events

---

### Когда Event Loop берет следующую задачу?

Когда **Call Stack становится пустым**.

---

# Что запомнить

- ✅ JavaScript — однопоточный.
- ✅ Event Loop управляет выполнением асинхронного кода.
- ✅ Синхронный код всегда выполняется первым.
- ✅ `setTimeout` попадает в **Task Queue**.
- ✅ Promise (`then`, `catch`, `finally`) попадают в **Microtask Queue**.
- ✅ **Microtask Queue имеет более высокий приоритет**, чем Task Queue.
- ✅ `setTimeout(..., 0)` не означает мгновенное выполнение.
- ✅ Event Loop берет новую задачу только после освобождения **Call Stack**.