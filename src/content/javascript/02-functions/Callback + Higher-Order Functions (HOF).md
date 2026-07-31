# Callback функции и Higher-Order Functions (HOF)

## Что такое Callback?

**Callback** — это функция, которая передается в другую функцию как аргумент и вызывается позже.

---

## Пример

```javascript
function greet(name, callback) {
  console.log(`Hello, ${name}`);

  callback();
}

function finish() {
  console.log("Finished");
}

greet("Alex", finish);
```

Результат:

```text
Hello, Alex
Finished
```

Функция `finish` была передана как аргумент и вызвана внутри `greet`.

---

## Callback с анонимной функцией

Часто callback пишут прямо внутри вызова:

```javascript
setTimeout(() => {
  console.log("Hello");
}, 1000);
```

Функция:

```javascript
() => {
  console.log("Hello");
}
```

является callback.

Она будет вызвана через 1 секунду.

---

# Где используются Callback?

## Array методы

Например:

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => {
  return number * 2;
});

console.log(doubled);
```

Результат:

```text
[2, 4, 6]
```

Функция внутри `map()` — это callback.

---

## События

```javascript
button.addEventListener("click", () => {
  console.log("Clicked");
});
```

Callback выполнится, когда пользователь нажмет кнопку.

---

## Асинхронный код

```javascript
setTimeout(() => {
  console.log("Done");
}, 1000);
```

Callback выполнится после завершения таймера.

---

# Проблема Callback

Большое количество вложенных callback может привести к **Callback Hell**.

Пример:

```javascript
login(user, () => {
  getProfile(() => {
    getPosts(() => {
      getComments(() => {
        console.log("Done");
      });
    });
  });
});
```

Код становится:

- сложно читать;
- сложно изменять;
- сложно обрабатывать ошибки.

Для решения этой проблемы появились:

- Promise;
- async/await.

---

# Что такое Higher-Order Function (HOF)?

**Higher-Order Function** — это функция, которая:

1. принимает другую функцию как аргумент;
2. возвращает функцию.

---

## Функция принимает другую функцию

Пример:

```javascript
function calculate(operation, a, b) {
  return operation(a, b);
}

function sum(a, b) {
  return a + b;
}

calculate(sum, 2, 3);
```

Результат:

```text
5
```

`calculate` — Higher-Order Function.

---

## Функция возвращает другую функцию

Пример:

```javascript
function multiplier(x) {
  return function (y) {
    return x * y;
  };
}

const double = multiplier(2);

double(5);
```

Результат:

```text
10
```

Функция `multiplier` возвращает новую функцию.

---

# Callback vs Higher-Order Function

Они связаны между собой:

```javascript
function higherOrder(callback) {
  callback();
}
```

Здесь:

- `higherOrder` — Higher-Order Function;
- `callback` — Callback функция.

---

Схема:

```
Higher-Order Function
          |
          |
          ↓
 принимает Callback
          |
          ↓
 вызывает его
```

---

# Самый популярный вопрос на собеседовании

Что выведет код?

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

- `setTimeout` не выполняется сразу.
- Callback попадает в очередь задач.
- Event Loop выполнит его после завершения основного кода.

---

# Еще вопрос

Является ли `map()` Higher-Order Function?

```javascript
const numbers = [1, 2, 3];

numbers.map((item) => item * 2);
```

Ответ:

```text
Да
```

Почему?

Потому что `map()` принимает функцию как аргумент.

---

# Где используются HOF?

- `map()`
- `filter()`
- `reduce()`
- `sort()`
- обработчики событий;
- Promise;
- React Hooks;
- middleware.

---

# Что сказать на собеседовании

> Callback — это функция, которая передается в другую функцию и вызывается внутри нее. Higher-Order Function — это функция, которая принимает другие функции или возвращает функции. В JavaScript это активно используется в работе с массивами, событиями и асинхронным кодом.

---

# Запомнить

- ✅ Callback — функция, переданная другой функции.
- ✅ HOF принимает или возвращает функцию.
- ✅ Все HOF работают с функциями как с данными.
- ✅ `map`, `filter`, `reduce` — примеры HOF.
- ✅ Callback Hell возникает из-за большого количества вложенных callback.
- ✅ Promise и async/await помогают заменить сложные цепочки callback.