# Деструктуризация (Destructuring)

## Что это?

**Деструктуризация (Destructuring)** — это синтаксис JavaScript, который позволяет быстро извлекать значения из объектов и массивов и записывать их в переменные.

Вместо:

```javascript
const user = {
  name: "Alex",
  age: 25
};

const name = user.name;
const age = user.age;
```

Можно написать:

```javascript
const { name, age } = user;
```

---

# Деструктуризация объектов

## Базовый пример

```javascript
const user = {
  name: "Alex",
  age: 25
};

const { name, age } = user;

console.log(name);
console.log(age);
```

Результат:

```text
Alex
25
```

JavaScript ищет свойства объекта по названию переменной.

---

# Другое имя переменной

Можно переименовать переменную:

```javascript
const user = {
  name: "Alex"
};

const { name: userName } = user;

console.log(userName);
```

Результат:

```text
Alex
```

Теперь:

```javascript
name → userName
```

---

# Значения по умолчанию

Если свойства нет, можно задать значение:

```javascript
const user = {
  name: "Alex"
};

const { age = 25 } = user;

console.log(age);
```

Результат:

```text
25
```

Но если значение существует:

```javascript
const user = {
  age: 30
};

const { age = 25 } = user;
```

Результат:

```text
30
```

Значение по умолчанию используется только для `undefined`.

---

# Вложенная деструктуризация

Можно доставать данные из вложенных объектов.

```javascript
const user = {
  name: "Alex",
  address: {
    city: "Kyiv",
    country: "Ukraine"
  }
};

const {
  address: {
    city,
    country
  }
} = user;

console.log(city);
```

Результат:

```text
Kyiv
```

---

# Деструктуризация в параметрах функции

Частый вариант в JavaScript и React.

Обычный способ:

```javascript
function showUser(user) {
  console.log(user.name);
}
```

С деструктуризацией:

```javascript
function showUser({ name, age }) {
  console.log(name, age);
}

showUser({
  name: "Alex",
  age: 25
});
```

Результат:

```text
Alex 25
```

---

# Деструктуризация массивов

Массивы используют порядок элементов.

Пример:

```javascript
const numbers = [10, 20, 30];

const [a, b, c] = numbers;

console.log(a);
```

Результат:

```text
10
```

Важно:

Для массивов важна позиция.

```javascript
const [first, second] = [100, 200];
```

Получаем:

```text
first = 100
second = 200
```

---

# Пропуск элементов массива

Можно пропускать значения.

```javascript
const numbers = [1, 2, 3];

const [, second] = numbers;

console.log(second);
```

Результат:

```text
2
```

---

# Значения по умолчанию в массивах

```javascript
const numbers = [10];

const [a, b = 20] = numbers;

console.log(b);
```

Результат:

```text
20
```

---

# Rest оператор в деструктуризации

`...` собирает оставшиеся значения.

---

## В массивах

```javascript
const numbers = [1, 2, 3, 4];

const [first, ...rest] = numbers;

console.log(rest);
```

Результат:

```text
[2, 3, 4]
```

---

## В объектах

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

# Деструктуризация и spread — разница

Они используют одинаковый синтаксис `...`, но делают разное.

---

## Spread

Раскрывает данные:

```javascript
const user = {
  name: "Alex"
};

const copy = {
  ...user
};
```

Создает новый объект.

---

## Rest

Собирает оставшиеся данные:

```javascript
const {
  name,
  ...rest
} = user;
```

Создает новый объект без `name`.

---

# Обмен переменных через деструктуризацию

Без деструктуризации:

```javascript
let a = 1;
let b = 2;

let temp = a;

a = b;
b = temp;
```

С деструктуризацией:

```javascript
let a = 1;
let b = 2;

[a, b] = [b, a];
```

Теперь:

```text
a = 2
b = 1
```

---

# Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
const user = {
  name: "Alex",
  age: 25
};

const {
  name,
  age,
  city = "Kyiv"
} = user;

console.log(city);
```

Ответ:

```text
Kyiv
```

Почему?

Поля `city` нет в объекте, поэтому используется значение по умолчанию.

---

# Еще вопрос

Что выведет код?

```javascript
const user = {
  name: "Alex"
};

const {
  name: username
} = user;

console.log(username);
```

Ответ:

```text
Alex
```

Почему?

Мы переименовали переменную:

```javascript
name → username
```

---

# Где используется деструктуризация?

- React props:

```javascript
function Button({ text, onClick }) {
}
```

- React hooks:

```javascript
const [value, setValue] = useState();
```

- работа с API:

```javascript
const { data, error } = response;
```

- импорт модулей:

```javascript
const { useState } = React;
```

---

# Что сказать на собеседовании

> Деструктуризация — это синтаксис JavaScript для извлечения значений из объектов и массивов. Она позволяет создавать переменные напрямую из структуры данных. Можно задавать значения по умолчанию, переименовывать свойства и использовать rest оператор для получения оставшихся значений.

---

# Запомнить

- ✅ Деструктуризация извлекает данные из объектов и массивов.
- ✅ Для объектов используется `{}`.
- ✅ Для массивов используется `[]`.
- ✅ В объектах важны названия свойств.
- ✅ В массивах важен порядок элементов.
- ✅ Можно задавать значения по умолчанию.
- ✅ `...rest` собирает оставшиеся данные.
- ✅ Часто используется в React и работе с API.