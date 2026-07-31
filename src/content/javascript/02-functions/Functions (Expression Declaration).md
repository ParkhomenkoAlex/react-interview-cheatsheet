**Функция** — это блок кода, который можно вызвать несколько раз для выполнения определенной задачи.

Функции позволяют:

- переиспользовать код;
- разделять программу на части;
- упрощать поддержку кода.

Пример:

```javascript
function sayHello() {
  console.log("Hello!");
}

sayHello();
```

Результат:

```text
Hello!
```

---

# Function Declaration

## Что это?

Обычное объявление функции.

```javascript
function sum(a, b) {
  return a + b;
}

sum(2, 3);
```

Результат:

```text
5
```

Особенность:

- имеет hoisting;
- можно вызвать до объявления.

Пример:

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Работает:

```text
Hello
```

---

# Function Expression

## Что это?

Функция сохраняется в переменную.

```javascript
const sum = function (a, b) {
  return a + b;
};

sum(2, 3);
```

Особенность:

- не имеет полного hoisting;
- зависит от способа объявления переменной.

Пример:

```javascript
sayHello();

const sayHello = function () {
  console.log("Hello");
};
```

Ошибка:

```text
ReferenceError
```

---

# Arrow Functions

## Что это?

Стрелочные функции — короткий синтаксис функций, добавленный в ES6.

Обычная функция:

```javascript
const sum = function (a, b) {
  return a + b;
};
```

Стрелочная:

```javascript
const sum = (a, b) => {
  return a + b;
};
```

Если тело состоит из одного выражения:

```javascript
const sum = (a, b) => a + b;
```

---

# Параметры и аргументы

## Параметры

Это переменные внутри объявления функции.

```javascript
function greet(name) {
  console.log(name);
}
```

`name` — параметр.

---

## Аргументы

Это реальные значения при вызове.

```javascript
greet("Alex");
```

`"Alex"` — аргумент.

---

# Значение по умолчанию

Можно задавать значения параметров заранее.

```javascript
function greet(name = "User") {
  console.log(name);
}

greet();
```

Результат:

```text
User
```

---

# Return

## Что это?

`return` возвращает значение из функции.

```javascript
function multiply(a, b) {
  return a * b;
}

const result = multiply(2, 5);

console.log(result);
```

Результат:

```text
10
```

Если `return` отсутствует:

```javascript
function test() {

}

console.log(test());
```

Результат:

```text
undefined
```

---

# Функции как объекты

В JavaScript функции являются объектами первого класса.

Это значит, что их можно:

- хранить в переменной;
- передавать как аргумент;
- возвращать из другой функции.

---

## Функция в переменной

```javascript
const greet = function () {
  console.log("Hello");
};
```

---

## Передача функции

```javascript
function execute(callback) {
  callback();
}

execute(() => {
  console.log("Done");
});
```

---

## Возврат функции

```javascript
function createFunction() {
  return function () {
    console.log("Hello");
  };
}

const fn = createFunction();

fn();
```

Это используется в замыканиях.

---

# Callback функции

## Что это?

Callback — это функция, которая передается в другую функцию как аргумент.

Пример:

```javascript
function processUser(name, callback) {
  callback(name);
}

processUser("Alex", function(name) {
  console.log(name);
});
```

Результат:

```text
Alex
```

---

# Higher-Order Functions

## Что это?

**Higher-Order Function** — функция, которая:

- принимает другую функцию;
- возвращает функцию.

Пример:

```javascript
function createMultiplier(x) {
  return function(y) {
    return x * y;
  };
}

const double = createMultiplier(2);

double(5);
```

Результат:

```text
10
```

---

# Чистые функции (Pure Functions)

## Что это?

Чистая функция:

1. При одинаковых входных данных всегда возвращает одинаковый результат.
2. Не изменяет внешнее состояние.

Пример:

```javascript
function sum(a, b) {
  return a + b;
}
```

Всегда:

```javascript
sum(2, 3); // 5
```

---

Не чистая функция:

```javascript
let count = 0;

function increase() {
  count++;
}
```

Она изменяет внешнюю переменную.

---

# Самый популярный вопрос на собеседовании

## В чем отличие Function Declaration и Function Expression?

Ответ:

```javascript
function declaration() {}

const expression = function () {};
```

Главное отличие:

- Function Declaration имеет hoisting.
- Function Expression создается только после выполнения строки с присваиванием.

---

## Еще вопрос

Что выведет код?

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

Ответ:

```text
Hello
```

Почему?

Потому что Function Declaration полностью поднимается при hoisting.

---

# Где используются функции?

- обработчики событий;
- React компоненты;
- callbacks;
- Array методы (`map`, `filter`, `reduce`);
- асинхронный код;
- создание переиспользуемой логики.

---

# Что сказать на собеседовании

> Функция в JavaScript — это объект первого класса, который может храниться в переменной, передаваться как аргумент и возвращаться из другой функции. Существуют Function Declaration, Function Expression и Arrow Functions. Функции используются для переиспользования кода, создания абстракций и работы с асинхронностью.

---

# Запомнить

- ✅ Функция — это переиспользуемый блок кода.
- ✅ Function Declaration имеет hoisting.
- ✅ Function Expression зависит от момента создания переменной.
- ✅ Arrow Functions имеют короткий синтаксис.
- ✅ Функции являются объектами первого класса.
- ✅ Callback — функция, переданная другой функции.
- ✅ Higher-Order Function принимает или возвращает функцию.