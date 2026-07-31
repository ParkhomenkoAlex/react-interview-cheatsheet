**Массив (Array)** — это специальный объект JavaScript, предназначенный для хранения упорядоченной коллекции данных.

Каждый элемент массива имеет свой индекс, который начинается с **0**.

---

## Пример

```javascript
const fruits = ["Apple", "Banana", "Orange"];
```

Индексы:

```text
0 → Apple
1 → Banana
2 → Orange
```

Получить элемент можно по индексу:

```javascript
console.log(fruits[0]);
```

Результат:

```text
Apple
```

---

# Как создать массив?

### Через литерал (самый популярный способ)

```javascript
const numbers = [1, 2, 3];
```

---

### Через конструктор

```javascript
const numbers = new Array(1, 2, 3);
```

Используется редко.

---

# Что можно хранить в массиве?

Массив может содержать любые типы данных.

```javascript
const arr = [
  10,
  "Hello",
  true,
  null,
  { name: "Alex" },
  [1, 2, 3],
  () => console.log("Hi")
];
```

---

# Длина массива

Свойство:

```javascript
length
```

Пример:

```javascript
const numbers = [10, 20, 30];

console.log(numbers.length);
```

Результат:

```text
3
```

---

# Изменение элементов

```javascript
const numbers = [1, 2, 3];

numbers[1] = 100;

console.log(numbers);
```

Результат:

```text
[1, 100, 3]
```

---

# Добавление элементов

## push()

Добавляет элемент в конец массива.

```javascript
const numbers = [1, 2];

numbers.push(3);

console.log(numbers);
```

Результат:

```text
[1, 2, 3]
```

---

## unshift()

Добавляет элемент в начало.

```javascript
const numbers = [2, 3];

numbers.unshift(1);

console.log(numbers);
```

Результат:

```text
[1, 2, 3]
```

---

# Удаление элементов

## pop()

Удаляет последний элемент.

```javascript
const numbers = [1, 2, 3];

numbers.pop();

console.log(numbers);
```

Результат:

```text
[1, 2]
```

---

## shift()

Удаляет первый элемент.

```javascript
const numbers = [1, 2, 3];

numbers.shift();

console.log(numbers);
```

Результат:

```text
[2, 3]
```

---

# Перебор массива

## for

```javascript
const numbers = [10, 20, 30];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
```

---

## for...of

```javascript
for (const number of numbers) {
  console.log(number);
}
```

---

## forEach()

```javascript
numbers.forEach((number) => {
  console.log(number);
});
```

---

# Как проверить, что это массив?

Используется:

```javascript
Array.isArray()
```

Пример:

```javascript
const arr = [1, 2, 3];

console.log(Array.isArray(arr));
```

Результат:

```text
true
```

---

# Массив — это объект

```javascript
const arr = [];

console.log(typeof arr);
```

Результат:

```text
object
```

Поэтому для проверки нельзя использовать:

```javascript
typeof arr === "array";
```

Такого типа не существует.

---

# Ссылочный тип данных

Массивы копируются по ссылке.

Пример:

```javascript
const arr1 = [1, 2, 3];

const arr2 = arr1;

arr2.push(4);

console.log(arr1);
```

Результат:

```text
[1, 2, 3, 4]
```

Обе переменные указывают на один и тот же массив.

---

# Как сделать копию массива?

Используется Spread.

```javascript
const arr1 = [1, 2, 3];

const arr2 = [...arr1];

arr2.push(4);

console.log(arr1);
```

Результат:

```text
[1, 2, 3]
```

---

# Многомерные массивы

В массиве могут храниться другие массивы.

```javascript
const matrix = [
  [1, 2],
  [3, 4]
];

console.log(matrix[1][0]);
```

Результат:

```text
3
```

---

# Пустые элементы массива

```javascript
const arr = new Array(3);

console.log(arr);
```

Результат:

```text
[ <3 empty items> ]
```

Это не то же самое, что:

```javascript
[undefined, undefined, undefined]
```

---

# Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
const arr = [1, 2, 3];

const copy = arr;

copy.push(4);

console.log(arr);
```

Ответ:

```text
[1, 2, 3, 4]
```

Почему?

Потому что массивы копируются по ссылке.

---

# Еще вопрос

Что выведет код?

```javascript
const arr = [];

console.log(typeof arr);
```

Ответ:

```text
object
```

Почему?

Потому что массив — это специальный объект JavaScript.

---

# Еще вопрос

Как правильно проверить массив?

Ответ:

```javascript
Array.isArray(value);
```

Не:

```javascript
typeof value === "array";
```

---

# Где используются массивы?

- списки пользователей;
- товары интернет-магазина;
- комментарии;
- результаты API;
- таблицы;
- коллекции данных;
- React (`map()` для рендера списков).

---

# Что сказать на собеседовании

> Массив — это специальный объект JavaScript для хранения упорядоченной коллекции данных. Элементы имеют числовые индексы, начиная с нуля. Массивы являются ссылочным типом данных, поэтому при присваивании копируется ссылка, а не сами данные. Для проверки массива используется `Array.isArray()`.

---

# Запомнить

- ✅ Массив — это объект.
- ✅ Индексация начинается с `0`.
- ✅ `length` возвращает количество элементов.
- ✅ `push()` и `pop()` работают с концом массива.
- ✅ `shift()` и `unshift()` работают с началом массива.
- ✅ Массивы копируются по ссылке.
- ✅ Для копирования массива используйте Spread (`...`).
- ✅ Проверка массива — `Array.isArray()`.