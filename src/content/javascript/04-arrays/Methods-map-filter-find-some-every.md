- `map()`
- `filter()`
- `find()`
- `some()`
- `every()`

Все эти методы принимают **callback-функцию**.

---

# map()

## Что делает?

Создает **новый массив**, преобразуя каждый элемент исходного массива.

Исходный массив **не изменяется**.

---

## Пример

```javascript
const numbers = [1, 2, 3];

const result = numbers.map((number) => number * 2);

console.log(result);
```

Результат:

```text
[2, 4, 6]
```

Исходный массив:

```javascript
console.log(numbers);
```

Результат:

```text
[1, 2, 3]
```

---

## Когда использовать?

Когда нужно преобразовать каждый элемент массива.

Например:

```javascript
const users = [
  { name: "Alex" },
  { name: "John" }
];

const names = users.map((user) => user.name);
```

Результат:

```text
["Alex", "John"]
```

---

# filter()

## Что делает?

Создает **новый массив**, содержащий только элементы, которые прошли проверку.

Исходный массив **не изменяется**.

---

## Пример

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.filter((number) => number > 3);

console.log(result);
```

Результат:

```text
[4, 5]
```

---

## Когда использовать?

Когда нужно оставить только подходящие элементы.

Например:

```javascript
const users = [
  { active: true },
  { active: false },
  { active: true }
];

const activeUsers = users.filter(
  (user) => user.active
);
```

---

# find()

## Что делает?

Возвращает **первый элемент**, который прошел проверку.

Если ничего не найдено — возвращает `undefined`.

---

## Пример

```javascript
const numbers = [3, 8, 12, 20];

const result = numbers.find((number) => number > 10);

console.log(result);
```

Результат:

```text
12
```

---

Если элемент не найден:

```javascript
const result = numbers.find(
  (number) => number > 100
);

console.log(result);
```

Результат:

```text
undefined
```

---

# some()

## Что делает?

Проверяет, есть ли **хотя бы один** элемент, который удовлетворяет условию.

Возвращает:

```text
true / false
```

---

## Пример

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.some(
  (number) => number > 3
);

console.log(result);
```

Результат:

```text
true
```

Потому что есть число:

```text
4
```

---

Если подходящих элементов нет:

```javascript
const result = numbers.some(
  (number) => number > 10
);
```

Результат:

```text
false
```

---

# every()

## Что делает?

Проверяет, выполняется ли условие **для всех элементов массива**.

Возвращает:

```text
true / false
```

---

## Пример

```javascript
const numbers = [2, 4, 6];

const result = numbers.every(
  (number) => number % 2 === 0
);

console.log(result);
```

Результат:

```text
true
```

Все числа четные.

---

Если хотя бы один элемент не подходит:

```javascript
const numbers = [2, 4, 5];

const result = numbers.every(
  (number) => number % 2 === 0
);

console.log(result);
```

Результат:

```text
false
```

---

# Сравнение методов

| Метод | Что возвращает |
|--------|----------------|
| `map()` | Новый массив |
| `filter()` | Новый массив |
| `find()` | Первый найденный элемент |
| `some()` | `true` или `false` |
| `every()` | `true` или `false` |

---

# Как работают callback-функции?

Во всех этих методах callback получает:

```javascript
(element, index, array)
```

Пример:

```javascript
numbers.map((element, index) => {
  console.log(element, index);
});
```

---

# Самый популярный вопрос на собеседовании

## Чем отличается `map()` от `forEach()`?

Ответ:

`map()` всегда возвращает новый массив.

```javascript
const result = [1, 2, 3].map(
  (number) => number * 2
);

console.log(result);
```

Результат:

```text
[2, 4, 6]
```

`forEach()` ничего не возвращает.

```javascript
const result = [1, 2, 3].forEach(
  (number) => number * 2
);

console.log(result);
```

Результат:

```text
undefined
```

---

# Еще вопрос

Что выведет код?

```javascript
const numbers = [1, 2, 3];

const result = numbers.filter(
  (number) => number > 5
);

console.log(result);
```

Ответ:

```text
[]
```

Почему?

Ни один элемент не прошел проверку.

---

# Еще вопрос

Что выведет код?

```javascript
const numbers = [1, 2, 3];

const result = numbers.find(
  (number) => number > 5
);

console.log(result);
```

Ответ:

```text
undefined
```

---

# Еще вопрос

Чем отличается `find()` от `filter()`?

Ответ:

```javascript
find()
```

возвращает:

```text
один элемент
```

или

```text
undefined
```

---

```javascript
filter()
```

всегда возвращает:

```text
новый массив
```

Даже если найден один элемент.

---

# Еще вопрос

Чем отличается `some()` от `every()`?

Ответ:

```javascript
some()
```

Проверяет:

> Есть ли хотя бы один подходящий элемент?

---

```javascript
every()
```

Проверяет:

> Подходят ли все элементы?

---

# Где используются?

- обработка данных из API;
- поиск элементов;
- фильтрация товаров;
- проверка условий;
- рендер списков в React;
- преобразование данных.

---

# Что сказать на собеседовании

> `map()`, `filter()`, `find()`, `some()` и `every()` — это методы массивов, которые принимают callback-функцию. `map()` преобразует каждый элемент и возвращает новый массив. `filter()` возвращает новый массив с элементами, прошедшими проверку. `find()` возвращает первый найденный элемент. `some()` проверяет, существует ли хотя бы один подходящий элемент, а `every()` — удовлетворяют ли условию все элементы.

---

# Запомнить

- ✅ `map()` — преобразует каждый элемент.
- ✅ `filter()` — оставляет подходящие элементы.
- ✅ `find()` — возвращает первый найденный элемент.
- ✅ `some()` — проверяет, есть ли хотя бы один подходящий элемент.
- ✅ `every()` — проверяет, подходят ли все элементы.
- ✅ `map()` и `filter()` всегда возвращают новый массив.
- ✅ `find()` возвращает элемент или `undefined`.
- ✅ `some()` и `every()` возвращают `true` или `false`.