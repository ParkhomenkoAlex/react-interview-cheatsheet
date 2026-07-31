**Переменная** — это именованное место для хранения данных.

В JavaScript переменные можно создавать с помощью:

- `var`
- `let`
- `const`

Главное отличие между ними — область видимости, возможность изменения значения и поведение при поднятии (hoisting).

---

## var

`var` — старый способ объявления переменных.

```javascript
var name = "Alex";

name = "John";

console.log(name);
```

Результат:

```text
John
```

Значение переменной можно изменять.

---

## Особенности var

### 1. Функциональная область видимости

`var` не имеет блочной области видимости.

```javascript
if (true) {
  var age = 25;
}

console.log(age);
```

Результат:

```text
25
```

Переменная доступна за пределами блока `if`.

---

### 2. Можно объявлять повторно

```javascript
var name = "Alex";

var name = "John";

console.log(name);
```

Результат:

```text
John
```

Это может приводить к ошибкам, поэтому сейчас `var` почти не используют.

---

## let

`let` появился в ES6 и является современным способом создания изменяемых переменных.

```javascript
let count = 0;

count++;

console.log(count);
```

Результат:

```text
1
```

---

## Особенности let

### 1. Блочная область видимости

`let` существует только внутри блока `{}`.

```javascript
if (true) {
  let message = "Hello";
}

console.log(message);
```

Результат:

```text
ReferenceError
```

---

### 2. Нельзя объявить повторно

```javascript
let name = "Alex";

let name = "John";
```

Ошибка:

```text
Identifier 'name' has already been declared
```

---

## const

`const` используется для создания переменных, которые нельзя переназначить.

```javascript
const age = 25;

age = 30;
```

Ошибка:

```text
Assignment to constant variable
```

---

## Важно про const и объекты

`const` запрещает изменить ссылку, но не сам объект.

```javascript
const user = {
  name: "Alex"
};

user.name = "John";

console.log(user.name);
```

Результат:

```text
John
```

Но так нельзя:

```javascript
user = {
  name: "Bob"
};
```

Потому что ссылка на объект не может быть изменена.

---

# Hoisting (поднятие)

## Что это?

**Hoisting** — это механизм JavaScript, при котором объявления переменных и функций обрабатываются до выполнения кода.

---

## var и hoisting

```javascript
console.log(name);

var name = "Alex";
```

JavaScript воспринимает это примерно так:

```javascript
var name;

console.log(name);

name = "Alex";
```

Результат:

```text
undefined
```

---

## let и const + hoisting

`let` и `const` тоже поднимаются, но находятся в **Temporal Dead Zone (TDZ)**.

---

## TDZ (Temporal Dead Zone)

## Что это?

**TDZ** — это временная область, в которой переменная существует, но доступ к ней запрещен.

Пример:

```javascript
console.log(name);

let name = "Alex";
```

Результат:

```text
ReferenceError
```

Почему?

Потому что переменная `name` уже создана, но еще не инициализирована.

---

## var vs let vs const

| | var | let | const |
|-|-|-|-|
| Можно изменить | ✅ | ✅ | ❌ |
| Можно объявить повторно | ✅ | ❌ | ❌ |
| Область видимости | function | block | block |
| Hoisting | undefined | TDZ | TDZ |
| Используется сейчас | редко | часто | чаще всего |

---

## Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
console.log(a);

var a = 10;
```

Ответ:

```text
undefined
```

Почему?

Потому что `var` поднимается вверх:

```javascript
var a;

console.log(a);

a = 10;
```

---

## Еще вопрос

Что выведет код?

```javascript
console.log(a);

let a = 10;
```

Ответ:

```text
ReferenceError
```

Почему?

Потому что `let` находится в TDZ до момента объявления.

---

## Что сказать на собеседовании

> В JavaScript есть три способа объявления переменных: var, let и const. Var имеет функциональную область видимости и поднимается со значением undefined. Let и const имеют блочную область видимости и находятся в Temporal Dead Zone до момента инициализации. В современном JavaScript обычно используют const по умолчанию, а let — когда значение нужно изменять.

---

## Запомнить

- ✅ `const` используем по умолчанию.
- ✅ `let` используем, если значение будет изменяться.
- ❌ `var` лучше избегать в современном коде.
- ✅ `var` имеет function scope.
- ✅ `let` и `const` имеют block scope.
- ✅ Hoisting работает со всеми объявлениями, но `let` и `const` имеют TDZ.
- ✅ `const` нельзя переназначить, но объект внутри можно изменять.