## Что такое `this`?

`this` — это ссылка на объект, **в контексте которого была вызвана функция**.

> `this` определяется **во время вызова функции**, а не во время её объявления (кроме стрелочных функций).

---

# 1. Обычная функция

```javascript
const user = {
  name: "Alex",
  sayHi() {
    console.log(this.name);
  },
};

user.sayHi();
```

Вывод:

```text
Alex
```

Здесь

```javascript
this === user
```

---

# 2. Обычный вызов функции

```javascript
function sayHi() {
  console.log(this);
}

sayHi();
```

В строгом режиме (`"use strict"`)

```text
undefined
```

Без строгого режима

```text
window
```

---

# 3. Метод объекта

```javascript
const user = {
  name: "Alex",
  sayHi() {
    console.log(this.name);
  },
};

user.sayHi();
```

Вывод

```text
Alex
```

`this` указывает на объект перед точкой.

---

# Потеря контекста

```javascript
const user = {
  name: "Alex",
  sayHi() {
    console.log(this.name);
  },
};

const fn = user.sayHi;

fn();
```

Вывод

```text
undefined
```

Почему?

Потому что теперь функция вызвана как

```javascript
fn();
```

а не

```javascript
user.sayHi();
```

Контекст потерялся.

---

# Как работают `call`, `apply` и `bind`?
Методи функцій которые позволяют **явно установить значение `this`**.

---

## `call()`

Вызывает функцию сразу.

```javascript
function sayHi() {
  console.log(this.name);
}

const user = {
  name: "Alex",
};

sayHi.call(user);
```

Вывод

```text
Alex
```

Передача аргументов:

```javascript
function greet(age) {
  console.log(this.name, age);
}

greet.call(user, 25);
```

---

## `apply()`

Работает как `call()`, но аргументы передаются массивом.

```javascript
function greet(age, city) {
  console.log(this.name, age, city);
}

greet.apply(user, [25, "Kyiv"]);
```

---

## `bind()`

**Не вызывает функцию сразу.**

Создает **новую функцию** с привязанным `this`.

```javascript
function sayHi() {
  console.log(this.name);
}

const user = {
  name: "Alex",
};

const fn = sayHi.bind(user);

fn();
```

Вывод

```text
Alex
```

---

# Разница

### `call`

```javascript
fn.call(user);
```

✔ вызывает сразу

---

### `apply`

```javascript
fn.apply(user, [1, 2]);
```

✔ вызывает сразу

✔ аргументы массивом

---

### `bind`

```javascript
const newFn = fn.bind(user);
```

✔ не вызывает

✔ возвращает новую функцию

---

# Стрелочные функции и `this`

У стрелочных функций **нет собственного `this`**.

Они берут `this` из внешней области видимости.

```javascript
const user = {
  name: "Alex",

  sayHi() {
    const print = () => {
      console.log(this.name);
    };

    print();
  },
};

user.sayHi();
```

Вывод

```text
Alex
```

Стрелочная функция использует `this` метода `sayHi`.

---

# Обычная функция внутри метода

```javascript
const user = {
  name: "Alex",

  sayHi() {
    function print() {
      console.log(this.name);
    }

    print();
  },
};

user.sayHi();
```

Вывод

```text
undefined
```

Потому что обычная функция получает собственный `this`.

---

# Что будет с `bind` на стрелочной функции?

Ничего.

```javascript
const user = {
  name: "Alex",
};

const fn = () => {
  console.log(this);
};

const bound = fn.bind(user);

bound();
```

`bind()` **не сможет изменить `this` стрелочной функции**.

Почему?

Потому что стрелочная функция вообще **не имеет собственного `this`**.

Она всегда использует внешний.

---

# Частые вопросы на собеседовании

### Что определяет `this`?

Не место объявления функции, а **место её вызова**.

Исключение — стрелочные функции.

---

### Можно ли изменить `this` стрелочной функции?

Нет.

Ни `call`, ни `apply`, ни `bind` на неё не влияют.

---

### Когда использовать стрелочные функции?

Когда нужно сохранить внешний `this`.

Например:

- `setTimeout`
- обработчики событий внутри методов
- React-компоненты
- колбэки

---

### Когда использовать обычные функции?

Когда нужен собственный `this`.

Например, методы объектов или конструкторы.

---

# Что запомнить

- ✅ `this` — объект, в контексте которого вызвана функция.
- ✅ У обычной функции `this` определяется при вызове.
- ✅ У стрелочной функции собственного `this` нет.
- ✅ `call()` — вызывает функцию сразу.
- ✅ `apply()` — вызывает сразу, аргументы передаются массивом.
- ✅ `bind()` — возвращает новую функцию с привязанным `this`.
- ✅ `bind()`, `call()` и `apply()` **не работают** со стрелочными функциями.
- ✅ Стрелочные функции наследуют `this` из внешней области видимости.