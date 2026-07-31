Тип данных — это характеристика значения, которая определяет, какие операции с ним можно выполнять.

В JavaScript все значения делятся на две группы:

```
Primitive Types

↓
string
number
bigint
boolean
undefined
null
symbol
```

и

```
Reference Types (Objects)
↓
Object

Array

Function

Date

Map

Set

RegExp

WeakMap

WeakSet

...
```

---

# Главное отличие

```
Примитивы
↓
хранятся по значению

Объекты
↓
хранятся по ссылке
```

Именно это отличие лежит в основе:

- копирования
- сравнения
- передачи в функции
- работы React
- immutability

---

# Primitive Types

В JavaScript существует 7 примитивных типов.

```
string

number

bigint

boolean

undefined

null

symbol
```

---

## String

```js
const name = "Alex";
```

```
typeof name

↓

"string"
```

---

## Number

```js
const age = 25;

const price = 19.99;
```

```
typeof age

↓

"number"
```

---

## BigInt

Используется для очень больших чисел.

```js
const id = 12345678901234567890n;
```

```
typeof id

↓

"bigint"
```

---

## Boolean

```js
const isAdmin = true;
```

```
typeof isAdmin

↓

"boolean"
```

---

## Undefined

Значение не присвоено.

```js
let user;

console.log(user);
```

```
undefined
```

---

## Null

Отсутствие значения.

```js
const selectedUser = null;
```

---

### Важно

```
typeof null
```

вернет

```js
"object"
```

Хотя `null` — примитив.

Это историческая ошибка JavaScript.

---

## Symbol

Создает уникальные значения.

```js
const id = Symbol("id");
```

```js
Symbol("id") === Symbol("id")
```

```
false
```

Каждый Symbol уникален.

---

# Объекты

Все, что не является примитивом — объект.

Например:

```js
const user = {

 name: "Alex"

};
```

Также объектами являются:

```
Object

Array

Function

Date

Map

Set

RegExp
```

---

# Как хранятся примитивы

Примитив хранит само значение.

```js
let a = 5;
```

Условно:

```
a
↓
5
```

---

# Как хранятся объекты

Переменная хранит не объект.

Она хранит ссылку на него.

```js
const user = {

 name: "Alex"

};
```

Условно:

```
user
↓
0x123
↓
{
 name:"Alex"
}
```

---

# Копирование примитивов

```js
let a = 5;

let b = a;
```

Получаем:

```
a
↓
5
↓
копия значения
↓
b
↓
5
```

Теперь:

```js
b = 10;
```

```
a
↓
5
b
↓
10
```

Переменные независимы.

---

# Копирование объектов

```js
const user1 = {

 name: "Alex"

};

const user2 = user1;
```

Получаем:

```
user1
↓
0x123 (ссылка на объект)
↓
{
 name:"Alex"
}
↑
user2
```

Обе переменные смотрят на один объект.

---

Теперь:

```js
user2.name = "John";
```

Получим

```js
console.log(user1.name);
```

```
John
```

---

# Сравнение примитивов

Примитивы сравниваются по значению.

```js
5 === 5
```

```
true
```

```js
"Alex" === "Alex"
```

```
true
```

---

# Сравнение объектов

Объекты сравниваются по ссылке.

```js
{} === {}
```

```
false
```

Почему?

```
{}

↓

0x123


{}

↓

0x456
```

Разные ссылки.

---

Еще пример

```js
[] === []
```

```
false
```

---

Но

```js
const arr = [];

arr === arr
```

```
true
```

Потому что ссылка одна.

---

# Mutable vs Immutable

## Примитивы

Примитивы immutable.

Их нельзя изменить.

```js
let text = "Alex";

text = "John";
```

На самом деле:

```
создалась новая строка
```

Старая не изменилась.

---

## Объекты

Объекты mutable.

```js
const user = {

 name:"Alex"

};

user.name = "John";
```

Объект изменился.

---

# const и объекты

Очень популярный вопрос.

```js
const user = {

 name:"Alex"

};

user.name = "John";
```

Работает.

Почему?

Потому что `const` запрещает менять ссылку.

Но не запрещает менять содержимое объекта.

---

Нельзя:

```js
user = {};
```

---

Можно:

```js
user.name = "John";
```

---

# Передача в функцию

## Примитив

```js
function change(x){

 x = 100;

}

let a = 5;

change(a);

console.log(a);
```

Получим

```
5
```

Функция получила копию значения.

---

## Объект

```js
function mutate(user){

 user.name = "John";

}

const person = {

 name:"Alex"

};

mutate(person);

console.log(person.name);
```

Получим

```
John
```

Функция получила копию ссылки.

---

# Shallow Copy

Spread делает только поверхностную копию.

```js
const user = {

 address:{

   city:"Kyiv"

 }

};

const copy = {

 ...user

};
```

Теперь

```js
copy.address === user.address
```

```
true
```

Вложенный объект общий.

---

# Deep Copy

Полностью независимая копия.

Современный способ:

```js
const copy = structuredClone(user);
```

---

Старый способ:

```js
JSON.parse(
 JSON.stringify(user)
);
```

Недостатки:

- теряются функции
- Date
- Map
- Set
- undefined

---

# Object.freeze()

Можно запретить изменение объекта.

```js
const user =
Object.freeze({

 name:"Alex"

});
```

---

# Boxing

Интересный вопрос.

Строка — примитив.

Но работает:

```js
"Alex".length
```

Почему?

JavaScript временно создает объект `String`.

```
Primitive

↓

String wrapper

↓

.length

↓

wrapper удаляется
```

Это называется **boxing**.

---

# Object.is()

Похож на `===`, но есть отличия.

```js
NaN === NaN
```

```
false
```

```js
Object.is(NaN, NaN)
```

```
true
```

---

Еще пример

```js
+0 === -0
```

```
true
```

```js
Object.is(+0, -0)
```

```
false
```

React использует `Object.is()` при сравнении некоторых значений состояния.

---

# Почему это важно для React?

React сравнивает ссылки.

Плохо:

```js
user.name = "John";
```

Хорошо:

```js
const updatedUser = {

 ...user,

 name:"John"

};
```

Новая ссылка:

```
старый объект

↓

0x123


новый объект

↓

0x456
```

React понимает:

```
данные изменились

↓

нужен render
```

---

# Частые вопросы на собеседовании

## Почему

```js
{} === {}
```

возвращает `false`?

Потому что это два разных объекта с разными ссылками.

---

## Почему

```js
"abc" === "abc"
```

возвращает `true`?

Потому что примитивы сравниваются по значению.

---

## Что копируется при

```js
const b = a;
```

Если `a` — примитив:

> копируется значение.

Если `a` — объект:

> копируется ссылка.

---

## Что делает const?

`const` запрещает переприсвоение переменной, но не запрещает изменять содержимое объекта.

---

## Чем shallow copy отличается от deep copy?

Shallow copy копирует только первый уровень объекта.

Deep copy создает полностью независимую копию всех вложенных объектов.

---

# Сравнение

| | Primitive | Object |
|---|---|---|
| Хранение | Значение | Ссылка |
| Копирование | Копия значения | Копия ссылки |
| `===` | По значению | По ссылке |
| Изменяемость | Immutable | Mutable |
| Передача в функцию | Копируется значение | Копируется ссылка |
| Хранение в памяти (упрощенно) | Stack | Heap |

---

# Коротко

```
Primitive

→ string
→ number
→ bigint
→ boolean
→ undefined
→ null
→ symbol

↓
хранят значение
↓
immutable
↓
копируются по значению


Object

↓
Object
Array
Function
Date
Map
Set
↓
хранятся по ссылке
↓
mutable
↓
копируются по ссылке


Важно помнить:

→ {} === {} → false

→ [] === [] → false

→ const запрещает переприсвоение, а не мутацию

→ spread (...) делает shallow copy

→ structuredClone() делает deep copy

→ React отслеживает изменения по ссылкам
```