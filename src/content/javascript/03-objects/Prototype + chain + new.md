# Prototype + Prototype Chain + new

**Prototype** — объект, из которого другие объекты наследуют свойства и методы.

Если свойство не найдено в объекте, JavaScript ищет его в prototype.

```js
const user = { name: "Alex" };

console.log(user.toString());
```

`toString()` найден в `Object.prototype`.

---

# prototype vs __proto__

## prototype

Есть только у **функций-конструкторов** и **классов**.

```js
function User() {}

console.log(User.prototype);
```

Используется при создании объектов через `new`.

---

## __proto__

Есть у объектов.

```js
const obj = {};

console.log(obj.__proto__);
```

Ссылка на prototype объекта.

---

# Prototype Chain

Если свойства нет в объекте, поиск идет по цепочке прототипов.

```js
const animal = {
  eats: true,
};

const dog = {};

Object.setPrototypeOf(dog, animal);

console.log(dog.eats);
```

Поиск:

```
dog
 ↓
animal
 ↓
Object.prototype
 ↓
null
```

---

# Где находятся методы?

## Массив

```js
const arr = [1, 2, 3];

arr.map();
arr.filter();
arr.push();
```

Все методы находятся в

```text
Array.prototype
```

---

## Строка

```js
"hello".toUpperCase();
```

Метод находится в

```text
String.prototype
```

---

## Функция

```js
fn.call();
fn.apply();
fn.bind();
```

Методы находятся в

```text
Function.prototype
```

---

## Объект

```js
obj.toString();
obj.hasOwnProperty();
```

Методы находятся в

```text
Object.prototype
```

---

# Что делает new?

```js
const user = new User("Alex");
```

Под капотом:

1. Создает пустой объект.
2. Связывает его с `User.prototype`.
3. Вызывает конструктор (`this = объект`).
4. Возвращает объект.

Примерно так:

```js
const obj = {};

Object.setPrototypeOf(obj, User.prototype);

User.call(obj, "Alex");

return obj;
```

---

# Свой метод через prototype

```js
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function () {
  console.log(this.name);
};

const alex = new User("Alex");

alex.sayHello();
```

Метод хранится один раз в памяти:

```
alex
 ↓
User.prototype
 ↓
sayHello
```

---

# constructor

Создается автоматически.

```js
function User() {}

console.log(User.prototype.constructor === User);
```

```
true
```

---

# Object.create()

Создает объект с указанным prototype.

```js
const animal = {
  eats: true,
};

const dog = Object.create(animal);

console.log(dog.eats);
```

---

# Object.getPrototypeOf()

Получить prototype объекта.

```js
Object.getPrototypeOf(obj);
```

---

# Object.setPrototypeOf()

Изменить prototype объекта.

```js
Object.setPrototypeOf(dog, animal);
```

---

# instanceof

Проверяет, есть ли prototype конструктора в цепочке прототипов объекта.

```js
const arr = [];

console.log(arr instanceof Array);
```

```
true
```

---

# class и prototype

```js
class User {
  sayHello() {}
}
```

Это почти то же самое, что

```js
function User() {}

User.prototype.sayHello = function () {};
```

`class` — синтаксический сахар над prototype.

---

# Частые вопросы

### Чем отличается prototype от __proto__?

- `prototype` — свойство функций и классов.
- `__proto__` — ссылка объекта на его prototype.

---

### Что такое Prototype Chain?

Цепочка поиска свойств:

```
объект
 ↓
prototype
 ↓
prototype
 ↓
null
```

---

### Что делает new?

- Создает объект.
- Связывает с `Constructor.prototype`.
- Вызывает конструктор.
- Возвращает объект.

---

### Где находятся методы массива?

```text
Array.prototype
```

---

### Почему работает toString()?

Потому что метод находится в

```text
Object.prototype
```

---

# Что сказать на собеседовании

> Prototype — это механизм наследования в JavaScript. Если свойство отсутствует у объекта, JavaScript ищет его по цепочке прототипов (Prototype Chain). Оператор `new` создает объект, связывает его с `Constructor.prototype`, вызывает конструктор и возвращает созданный объект. Классы (`class`) являются синтаксическим сахаром над prototype.

---

# Запомнить

- ✅ `prototype` — есть у функций и классов.
- ✅ `__proto__` — есть у объектов.
- ✅ Prototype Chain — поиск свойств по цепочке прототипов.
- ✅ `new` создает объект и связывает его с `Constructor.prototype`.
- ✅ Методы массивов → `Array.prototype`.
- ✅ Методы строк → `String.prototype`.
- ✅ Методы функций → `Function.prototype`.
- ✅ Методы объектов → `Object.prototype`.
- ✅ `class` — синтаксический сахар над prototype.
- ✅ `instanceof` проверяет наличие prototype конструктора в цепочке прототипов объекта.


## Стандартний Prototype Chain

Для більшості об'єктів базовим прототипом є:

```text
Object.prototype
```

Саме в ньому знаходяться стандартні методи:

- `hasOwnProperty()`
- `toString()`
- `valueOf()`
- `isPrototypeOf()`
- `propertyIsEnumerable()`

Над `Object.prototype` вже нічого немає.

```text
Object.prototype
        ↓
      null
```

Перевірити це можна так:

```js
const obj = {};

Object.getPrototypeOf(obj);              // Object.prototype
Object.getPrototypeOf(Object.prototype); // null
```

Саме `null` є кінцем Prototype Chain.

---

## Що відбувається, якщо властивість не знайдена?

При зверненні до неіснуючої властивості JavaScript проходить увесь ланцюг прототипів до `null`.

Якщо властивість так і не знайдена, повертається:

```js
undefined
```

Це **не помилка**.

Наприклад:

```js
const obj = {};

console.log(obj.someProperty);
```

Пошук відбувається так:

```text
obj
 ↓
Object.prototype
 ↓
null
 ↓
undefined
```

---

## Типові Prototype Chain

### Звичайний об'єкт

```text
obj
 ↓
Object.prototype
 ↓
null
```

---

### Масив

```text
arr
 ↓
Array.prototype
 ↓
Object.prototype
 ↓
null
```

---

### Функція

```text
fn
 ↓
Function.prototype
 ↓
Object.prototype
 ↓
null
```

---

### Date

```text
date
 ↓
Date.prototype
 ↓
Object.prototype
 ↓
null
```

---

### Map

```text
map
 ↓
Map.prototype
 ↓
Object.prototype
 ↓
null
```

---

### Set

```text
set
 ↓
Set.prototype
 ↓
Object.prototype
 ↓
null
```

---

Усі стандартні ланцюги зрештою доходять до `Object.prototype`.

Саме тому:

- масиви мають `toString()`;
- функції мають `hasOwnProperty()`;
- `Date`, `Map`, `Set` теж успадковують методи `Object.prototype`.

---

# Виняток — Object.create(null)

`Object.create(null)` створює об'єкт **без прототипа**.

```js
const dict = Object.create(null);

Object.getPrototypeOf(dict);
```

Результат:

```js
null
```

Prototype Chain:

```text
dict
 ↓
null
```

Такий об'єкт **не успадковує** методи з `Object.prototype`.

```js
dict.toString;        // undefined
dict.hasOwnProperty;  // undefined
dict.valueOf;         // undefined
```

---

# Навіщо використовують Object.create(null)?

Найчастіше — для створення **безпечних словників (dictionary / map)**.

Переваги:

- відсутні конфлікти з методами `Object.prototype`;
- захист від Prototype Pollution;
- можна безпечно використовувати будь-які рядки як ключі.

Звичайний об'єкт:

```js
const obj = {};

obj["__proto__"];
```

Результат:

```text
Object.prototype
```

Тут `__proto__` — спеціальна властивість.

---

Об'єкт без прототипа:

```js
const dict = Object.create(null);

dict["__proto__"] = "safe value";

console.log(dict["__proto__"]);
```

Результат:

```text
safe value
```

Тепер `__proto__` — звичайний ключ.

Такий підхід часто використовують для:

- кешів;
- словників;
- даних із API;
- user input, який використовується як ключ.

---

# Як подивитися Prototype Chain?

```js
function chain(obj) {
  const result = [];

  while (obj !== null) {
    result.push(obj);
    obj = Object.getPrototypeOf(obj);
  }

  return result;
}
```

Приклади:

```js
chain([]);
// [Array, Array.prototype, Object.prototype]

chain({});
// [{}, Object.prototype]

chain(Object.create(null));
// [{}]
```

Для `Object.create(null)` ланцюг закінчується одразу.

---

# Підсумок

- ✅ Пошук по Prototype Chain завершується, коли `[[Prototype]] === null`.
- ✅ Для звичайних об'єктів це відбувається після `Object.prototype`.
- ✅ Якщо властивість не знайдена до `null`, JavaScript повертає `undefined`.
- ✅ `Object.create(null)` створює об'єкт без прототипа.
- ✅ Такі об'єкти використовують як безпечні словники (`dictionary`) для роботи з довільними ключами.