# reduce(), sort(), slice(), splice()

## Что такое reduce()?

`reduce()` — это метод массива, который позволяет **свести массив к одному значению**.

Это может быть:

- число;
- строка;
- объект;
- массив;
- любое другое значение.

---

## Синтаксис

```javascript
array.reduce((accumulator, currentValue) => {
  // ...
}, initialValue);
```

Параметры:

- `accumulator` — накопленное значение.
- `currentValue` — текущий элемент массива.
- `initialValue` — начальное значение аккумулятора.

---

## Пример

Посчитать сумму чисел.

```javascript
const numbers = [1, 2, 3, 4];

const sum = numbers.reduce((acc, number) => {
  return acc + number;
}, 0);

console.log(sum);
```

Результат:

```text
10
```

---

## Как работает?

Массив:

```text
[1, 2, 3, 4]
```

Шаги:

```text
acc = 0

0 + 1 = 1

1 + 2 = 3

3 + 3 = 6

6 + 4 = 10
```

---

## Еще пример

Получить объект по массиву.

```javascript
const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "John" }
];

const result = users.reduce((acc, user) => {
  acc[user.id] = user;

  return acc;
}, {});

console.log(result);
```

Результат:

```javascript
{
  1: { id: 1, name: "Alex" },
  2: { id: 2, name: "John" }
}
```

---

# sort()

## Что делает?

Сортирует массив.

⚠️ **Изменяет исходный массив.**

---

## Пример

```javascript
const fruits = ["Banana", "Apple", "Orange"];

fruits.sort();

console.log(fruits);
```

Результат:

```text
["Apple", "Banana", "Orange"]
```

---

## Важный момент

Без функции сравнения числа сортируются как строки.

```javascript
const numbers = [1, 20, 3];

numbers.sort();

console.log(numbers);
```

Результат:

```text
[1, 20, 3]
```

---

Правильно:

```javascript
numbers.sort((a, b) => a - b);
```

Результат:

```text
[1, 3, 20]
```

---

## Сортировка по убыванию

```javascript
numbers.sort((a, b) => b - a);
```

Результат:

```text
[20, 3, 1]
```

---

# slice()

## Что делает?

Возвращает **копию части массива**.

Исходный массив **не изменяется**.

---

## Синтаксис

```javascript
array.slice(start, end);
```

`end` не включается.

---

## Пример

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.slice(1, 4);

console.log(result);
```

Результат:

```text
[2, 3, 4]
```

Исходный массив:

```text
[1, 2, 3, 4, 5]
```

не изменился.

---

## Копия массива

```javascript
const copy = numbers.slice();
```

---

# splice()

## Что делает?

Позволяет:

- удалить элементы;
- добавить элементы;
- заменить элементы.

⚠️ **Изменяет исходный массив.**

---

## Синтаксис

```javascript
array.splice(start, deleteCount, ...items);
```

---

## Удаление

```javascript
const numbers = [1, 2, 3, 4];

numbers.splice(1, 2);

console.log(numbers);
```

Результат:

```text
[1, 4]
```

---

## Добавление

```javascript
const numbers = [1, 4];

numbers.splice(1, 0, 2, 3);

console.log(numbers);
```

Результат:

```text
[1, 2, 3, 4]
```

---

## Замена

```javascript
const numbers = [1, 2, 3];

numbers.splice(1, 1, 100);

console.log(numbers);
```

Результат:

```text
[1, 100, 3]
```

---

# Сравнение slice() и splice()

| Метод | Изменяет массив | Что делает |
|--------|-----------------|------------|
| `slice()` | ❌ Нет | Возвращает часть массива |
| `splice()` | ✅ Да | Удаляет, добавляет или заменяет элементы |

---

# Самые популярные вопросы на собеседовании

## Чем отличается slice() от splice()?

Ответ:

`slice()`:

- не изменяет исходный массив;
- возвращает новый массив.

```javascript
const arr = [1, 2, 3];

const result = arr.slice(1);

console.log(arr);
console.log(result);
```

Результат:

```text
[1, 2, 3]
[2, 3]
```

---

`splice()`:

- изменяет исходный массив.

```javascript
const arr = [1, 2, 3];

arr.splice(1, 1);

console.log(arr);
```

Результат:

```text
[1, 3]
```

---

## Почему sort() иногда сортирует неправильно?

Что выведет код?

```javascript
const numbers = [1, 10, 2];

numbers.sort();

console.log(numbers);
```

Ответ:

```text
[1, 10, 2]
```

Почему?

Потому что без функции сравнения элементы преобразуются в строки.

Правильно:

```javascript
numbers.sort((a, b) => a - b);
```

---

## Что выведет код?

```javascript
const numbers = [1, 2, 3];

const result = numbers.reduce((acc, number) => {
  return acc + number;
}, 0);

console.log(result);
```

Ответ:

```text
6
```

---

## Какой метод изменяет массив?

Ответ:

Изменяют:

- ✅ `sort()`
- ✅ `splice()`

Не изменяют:

- ✅ `reduce()`
- ✅ `slice()`

---

# Где используются?

- `reduce()` — подсчет суммы, группировка, преобразование данных.
- `sort()` — сортировка товаров, пользователей, дат.
- `slice()` — получение части массива, копирование.
- `splice()` — удаление, вставка и замена элементов.

---

# Что сказать на собеседовании

> `reduce()` сводит массив к одному значению. `sort()` сортирует массив и изменяет его. `slice()` возвращает часть массива без изменения исходного. `splice()` изменяет массив, позволяя удалять, добавлять и заменять элементы.

---

# Запомнить

- ✅ `reduce()` возвращает одно итоговое значение.
- ✅ `sort()` изменяет исходный массив.
- ✅ Для чисел в `sort()` используйте `(a, b) => a - b`.
- ✅ `slice()` возвращает новый массив.
- ✅ `splice()` изменяет исходный массив.
- ✅ `slice()` — копирует, `splice()` — изменяет.