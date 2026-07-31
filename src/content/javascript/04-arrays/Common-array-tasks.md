# Получить новый массив

Используется:

```javascript
map()
```

Пример:

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => number * 2);

console.log(doubled);
```

Результат:

```text
[2, 4, 6]
```

---

# Отфильтровать элементы

Используется:

```javascript
filter()
```

Пример:

```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter(
  (number) => number % 2 === 0
);

console.log(evenNumbers);
```

Результат:

```text
[2, 4]
```

---

# Найти элемент

Используется:

```javascript
find()
```

Пример:

```javascript
const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "John" }
];

const user = users.find(
  (user) => user.id === 2
);

console.log(user);
```

Результат:

```javascript
{ id: 2, name: "John" }
```

---

# Проверить наличие элемента

Используется:

```javascript
includes()
```

Пример:

```javascript
const fruits = ["Apple", "Banana", "Orange"];

console.log(fruits.includes("Banana"));
```

Результат:

```text
true
```

---

# Проверить условие

Хотя бы один элемент подходит:

```javascript
some()
```

```javascript
const numbers = [1, 2, 3];

console.log(
  numbers.some((number) => number > 2)
);
```

Результат:

```text
true
```

---

Все элементы подходят:

```javascript
every()
```

```javascript
const numbers = [2, 4, 6];

console.log(
  numbers.every((number) => number % 2 === 0)
);
```

Результат:

```text
true
```

---

# Посчитать сумму

Используется:

```javascript
reduce()
```

```javascript
const numbers = [1, 2, 3, 4];

const sum = numbers.reduce(
  (acc, number) => acc + number,
  0
);

console.log(sum);
```

Результат:

```text
10
```

---

# Удалить дубликаты

Используется:

```javascript
Set
```

```javascript
const numbers = [1, 2, 2, 3, 3, 4];

const unique = [...new Set(numbers)];

console.log(unique);
```

Результат:

```text
[1, 2, 3, 4]
```

---

# Отсортировать массив

```javascript
const numbers = [5, 1, 8, 3];

numbers.sort((a, b) => a - b);

console.log(numbers);
```

Результат:

```text
[1, 3, 5, 8]
```

---

# Скопировать массив

Используется Spread.

```javascript
const arr = [1, 2, 3];

const copy = [...arr];
```

или

```javascript
const copy = arr.slice();
```

---

# Объединить массивы

```javascript
const arr1 = [1, 2];

const arr2 = [3, 4];

const result = [...arr1, ...arr2];

console.log(result);
```

Результат:

```text
[1, 2, 3, 4]
```

---

# Развернуть массив

```javascript
const numbers = [1, 2, 3];

numbers.reverse();

console.log(numbers);
```

Результат:

```text
[3, 2, 1]
```

⚠️ `reverse()` изменяет исходный массив.

---

# Преобразовать массив в строку

```javascript
const fruits = ["Apple", "Banana", "Orange"];

console.log(fruits.join(", "));
```

Результат:

```text
Apple, Banana, Orange
```

---

# Преобразовать строку в массив

```javascript
const text = "JavaScript";

const letters = text.split("");

console.log(letters);
```

Результат:

```text
["J", "a", "v", "a", "S", "c", "r", "i", "p", "t"]
```

---

# Самые популярные вопросы на собеседовании

## Как удалить дубликаты?

Ответ:

```javascript
const unique = [...new Set(array)];
```

---

## Как найти сумму массива?

Ответ:

```javascript
const sum = numbers.reduce(
  (acc, number) => acc + number,
  0
);
```

---

## Как объединить два массива?

Ответ:

```javascript
const result = [...arr1, ...arr2];
```

или

```javascript
const result = arr1.concat(arr2);
```

---

## Как проверить наличие элемента?

Ответ:

```javascript
array.includes(value);
```

или, если нужна проверка по условию:

```javascript
array.some(callback);
```

---

## Как сделать копию массива?

Ответ:

```javascript
const copy = [...array];
```

или

```javascript
const copy = array.slice();
```

---

# Что сказать на собеседовании

> Для работы с массивами важно выбирать подходящий метод под конкретную задачу. `map()` используется для преобразования элементов, `filter()` — для фильтрации, `find()` — для поиска первого элемента, `reduce()` — для получения одного итогового значения, `some()` и `every()` — для проверки условий, а `Set` помогает быстро удалить дубликаты.

---

# Запомнить

- ✅ `map()` — преобразование массива.
- ✅ `filter()` — фильтрация элементов.
- ✅ `find()` — поиск первого элемента.
- ✅ `includes()` — проверка наличия значения.
- ✅ `some()` — хотя бы один элемент подходит.
- ✅ `every()` — подходят все элементы.
- ✅ `reduce()` — получение одного итогового значения.
- ✅ `Set` — быстрое удаление дубликатов.
- ✅ Spread (`...`) — копирование и объединение массивов.
- ✅ `join()` — массив → строка.
- ✅ `split()` — строка → массив.