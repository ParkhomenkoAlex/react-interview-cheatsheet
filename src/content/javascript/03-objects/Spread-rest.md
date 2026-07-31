# Spread и Rest операторы (...args)

## Что это?

**Spread (`...`)** и **Rest (`...`)** — это два разных оператора JavaScript, которые используют одинаковый синтаксис `...`, но делают противоположные вещи.

Главная разница:

- **Spread** → раскрывает (разворачивает) данные.
- **Rest** → собирает оставшиеся данные.

---

# Spread оператор

## Что делает Spread?

Spread разворачивает элементы массива или свойства объекта.

Пример:

```javascript
const numbers = [1, 2, 3];

console.log(...numbers);
```

Результат:

```text
1 2 3
```

Без spread:

```javascript
console.log(numbers);
```

Получим:

```text
[1, 2, 3]
```

---

# Spread с массивами

## Копирование массива

Без spread:

```javascript
const numbers = [1, 2, 3];

const copy = numbers;

copy.push(4);

console.log(numbers);
```

Результат:

```text
[1, 2, 3, 4]
```

Почему?

Потому что массив скопировался по ссылке.

---

Со spread:

```javascript
const numbers = [1, 2, 3];

const copy = [...numbers];

copy.push(4);

console.log(numbers);
```

Результат:

```text
[1, 2, 3]
```

Создался новый массив.

---

# Объединение массивов

Вместо:

```javascript
const first = [1, 2];
const second = [3, 4];

const result = first.concat(second);
```

Можно:

```javascript
const result = [
  ...first,
  ...second
];
```

Результат:

```text
[1, 2, 3, 4]
```

---

# Добавление элементов

```javascript
const numbers = [2, 3];

const result = [
  1,
  ...numbers,
  4
];

console.log(result);
```

Результат:

```text
[1, 2, 3, 4]
```

---

# Spread с объектами

## Копирование объекта

```javascript
const user = {
  name: "Alex",
  age: 25
};

const copy = {
  ...user
};
```

Теперь:

```javascript
copy.name = "John";

console.log(user.name);
```

Результат:

```text
Alex
```

---

# Объединение объектов

```javascript
const user = {
  name: "Alex"
};

const info = {
  age: 25
};

const result = {
  ...user,
  ...info
};
```

Результат:

```javascript
{
  name: "Alex",
  age: 25
}
```

---

# Если свойства одинаковые

Последнее значение перезаписывает предыдущее.

```javascript
const user = {
  name: "Alex"
};

const update = {
  name: "John"
};

const result = {
  ...user,
  ...update
};
```

Результат:

```javascript
{
  name: "John"
}
```

Почему?

Потому что `update` идет позже.

---

# Rest оператор

## Что делает Rest?

Rest собирает оставшиеся значения в массив или объект.

---

# Rest в функциях

Пример:

```javascript
function sum(...numbers) {
  console.log(numbers);
}

sum(1, 2, 3, 4);
```

Результат:

```javascript
[1, 2, 3, 4]
```

Все аргументы собираются в массив.

---

## Использование

```javascript
function sum(...numbers) {
  return numbers.reduce(
    (total, number) => total + number,
    0
  );
}

sum(1, 2, 3);
```

Результат:

```text
6
```

---

# Rest и обычные параметры

Rest должен быть последним параметром.

Правильно:

```javascript
function user(name, ...roles) {
  console.log(name);
  console.log(roles);
}

user(
  "Alex",
  "admin",
  "editor"
);
```

Результат:

```text
Alex

[
  "admin",
  "editor"
]
```

---

Нельзя:

```javascript
function test(...args, last) {

}
```

Ошибка:

```text
Rest parameter must be last
```

---

# Rest в деструктуризации массивов

```javascript
const numbers = [1, 2, 3, 4];

const [first, ...rest] = numbers;

console.log(first);
console.log(rest);
```

Результат:

```text
1

[2, 3, 4]
```

---

# Rest в деструктуризации объектов

```javascript
const user = {
  name: "Alex",
  age: 25,
  city: "Kyiv"
};

const {
  name,
  ...other
} = user;

console.log(other);
```

Результат:

```javascript
{
  age: 25,
  city: "Kyiv"
}
```

---

# Spread vs Rest

Одинаковый синтаксис:

```javascript
...
```

Но разное назначение.

---

## Spread

Раскрывает:

```javascript
const numbers = [1, 2, 3];

console.log(...numbers);
```

Получаем:

```text
1 2 3
```

---

## Rest

Собирает:

```javascript
const [first, ...rest] = [1, 2, 3];
```

Получаем:

```javascript
first = 1

rest = [2, 3]
```

---

# Поверхностное копирование

Важно:

Spread делает только **shallow copy**.

Пример:

```javascript
const user = {
  name: "Alex",

  address: {
    city: "Kyiv"
  }
};

const copy = {
  ...user
};

copy.address.city = "Lviv";

console.log(user.address.city);
```

Результат:

```text
Lviv
```

Почему?

Вложенный объект все еще имеет общую ссылку.

---

# Глубокое копирование

Для глубокого копирования можно использовать:

```javascript
const copy = structuredClone(user);
```

Теперь вложенные объекты будут независимыми.

---

# Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
const a = {
  name: "Alex"
};

const b = {
  ...a
};

b.name = "John";

console.log(a.name);
```

Ответ:

```text
Alex
```

Почему?

Spread создал новый объект.

---

# Еще вопрос

Что выведет код?

```javascript
const user = {
  name: "Alex"
};

const updatedUser = {
  ...user,
  name: "John"
};

console.log(updatedUser.name);
```

Ответ:

```text
John
```

Почему?

Новое значение перезаписало старое.

---

# Где используется Spread и Rest?

- React state:

```javascript
setUser({
  ...user,
  name: "John"
});
```

- передача props:

```javascript
<Component {...props} />
```

- объединение данных;
- копирование массивов;
- работа с функциями;
- деструктуризация.

---

# Что сказать на собеседовании

> Spread и Rest используют одинаковый оператор `...`, но выполняют разные задачи. Spread раскрывает элементы массива или свойства объекта, например при копировании или объединении. Rest собирает оставшиеся значения в массив или объект, например при работе с аргументами функций или деструктуризацией. Spread делает только поверхностную копию.

---

# Запомнить

- ✅ Spread (`...`) раскрывает данные.
- ✅ Rest (`...`) собирает данные.
- ✅ В функциях `...args` создает массив аргументов.
- ✅ Rest всегда должен быть последним параметром.
- ✅ Spread копирует только первый уровень.
- ✅ Для глубокого копирования нужен `structuredClone`.
- ✅ В React spread часто используется для обновления state и передачи props.