**Scope (область видимости)** — это правило, которое определяет, где переменная доступна в коде.

В JavaScript есть несколько видов области видимости:

- Global Scope
- Function Scope
- Block Scope
- Module Scope

---

# Global Scope

Переменные, созданные вне функций и блоков, находятся в глобальной области видимости.

```javascript
const name = "Alex";

function sayHello() {
  console.log(name);
}

sayHello();
```

Результат:

```text
Alex
```

Функция имеет доступ к глобальной переменной.

---

# Function Scope

Переменные внутри функции доступны только внутри этой функции.

```javascript
function test() {
  const age = 25;

  console.log(age);
}

test();

console.log(age);
```

Результат:

```text
25
ReferenceError
```

Переменная `age` существует только внутри `test()`.

---

# Block Scope

Block Scope — это область внутри фигурных скобок `{}`.

Её имеют:

- `let`
- `const`

Пример:

```javascript
if (true) {
  let message = "Hello";
  const age = 25;
}

console.log(message);
```

Результат:

```text
ReferenceError
```

Потому что переменные существуют только внутри блока.

---

## var и Block Scope

`var` не имеет блочной области видимости.

```javascript
if (true) {
  var name = "Alex";
}

console.log(name);
```

Результат:

```text
Alex
```

Поэтому `var` часто может создавать неожиданные ошибки.

---

# Lexical Scope (Лексическая область видимости)

## Что это?

**Lexical Scope** означает, что область видимости определяется местом, где функция была создана, а не где она вызывается.

Пример:

```javascript
const name = "Alex";

function outer() {
  const age = 25;

  function inner() {
    console.log(name);
    console.log(age);
  }

  inner();
}

outer();
```

Функция `inner()` имеет доступ к:

- своим переменным;
- переменным `outer`;
- глобальным переменным.

---

# Lexical Environment

## Что это?

**Lexical Environment** — это внутренний механизм JavaScript, который хранит:

1. локальные переменные;
2. ссылки на внешнее окружение.

Каждая функция при создании получает своё окружение.

Пример:

```javascript
const global = "global";

function outer() {
  const outerValue = "outer";

  function inner() {
    const innerValue = "inner";

    console.log(innerValue);
    console.log(outerValue);
    console.log(global);
  }

  inner();
}
```

Цепочка поиска:

```
inner()
  |
  ↓
outer()
  |
  ↓
Global Scope
```

JavaScript ищет переменную сначала внутри текущего окружения, затем идет выше.

---

# Scope Chain

## Что это?

**Scope Chain** — это цепочка областей видимости, по которой JavaScript ищет переменные.

Пример:

```javascript
const a = 1;

function first() {
  const b = 2;

  function second() {
    const c = 3;

    console.log(a);
    console.log(b);
    console.log(c);
  }

  second();
}
```

Поиск:

```
second()
 ↓
first()
 ↓
Global
```

---

# Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
let name = "Alex";

function test() {
  let name = "John";

  function inner() {
    console.log(name);
  }

  inner();
}

test();
```

Ответ:

```text
John
```

Почему?

Потому что `inner()` ищет переменную `name` сначала в своем окружении, затем во внешнем.

Она находит `name` внутри `test()`.

---

# Еще вопрос

Что выведет код?

```javascript
let x = 10;

function test() {
  console.log(x);

  let x = 20;
}

test();
```

Ответ:

```text
ReferenceError
```

Почему?

Потому что `let x` находится в TDZ.

JavaScript знает о существовании переменной, но доступ к ней запрещен до объявления.

---

# Где используется Scope?

Scope используется постоянно:

- функции;
- модули;
- React компоненты;
- замыкания;
- обработчики событий;
- асинхронный код.

---

# Что сказать на собеседовании

> Scope — это область видимости переменных, которая определяет, где они доступны. В JavaScript есть глобальная, функциональная и блочная области видимости. JavaScript использует lexical scope, поэтому функция имеет доступ к переменным из места, где она была создана. Для поиска переменных используется scope chain.

---

# Запомнить

- ✅ Scope определяет доступность переменных.
- ✅ `let` и `const` имеют block scope.
- ✅ `var` имеет function scope.
- ✅ JavaScript использует lexical scope.
- ✅ Переменные ищутся через scope chain.
- ✅ Замыкания работают благодаря lexical environment.