**Объект (Object)** — это структура данных, которая хранит данные в виде пар **ключ: значение**.

Объекты используются для хранения информации об одной сущности.

Пример:

```javascript
const user = {
  name: "Alex",
  age: 25,
  isAdmin: true
};
```

Здесь:

- `name`, `age`, `isAdmin` — ключи (properties);
- `"Alex"`, `25`, `true` — значения.

---

# Создание объекта

## Объектный литерал

Самый распространенный способ:

```javascript
const user = {
  name: "Alex",
  age: 25
};
```

---

## Через new Object()

Можно создать через конструктор:

```javascript
const user = new Object();

user.name = "Alex";
```

Но такой способ почти никогда не используется.

Обычно используют:

```javascript
{}
```

---

# Доступ к свойствам

Есть два способа:

---

## Через точку

```javascript
const user = {
  name: "Alex"
};

console.log(user.name);
```

Результат:

```text
Alex
```

---

## Через квадратные скобки

```javascript
console.log(user["name"]);
```

Результат:

```text
Alex
```

---

## Когда нужны квадратные скобки?

Когда ключ хранится в переменной:

```javascript
const key = "name";

console.log(user[key]);
```

Результат:

```text
Alex
```

---

# Добавление и изменение свойств

Можно добавлять новые свойства:

```javascript
const user = {
  name: "Alex"
};

user.age = 25;
```

Теперь:

```javascript
{
  name: "Alex",
  age: 25
}
```

---

Изменение:

```javascript
user.name = "John";
```

Теперь:

```javascript
{
  name: "John"
}
```

---

# Удаление свойств

Используется оператор `delete`.

```javascript
const user = {
  name: "Alex",
  age: 25
};

delete user.age;
```

Результат:

```javascript
{
  name: "Alex"
}
```

---

# Методы объекта

Объект может хранить функции.

Такие функции называются **методами**.

Пример:

```javascript
const user = {
  name: "Alex",

  sayHello() {
    console.log("Hello");
  }
};

user.sayHello();
```

Результат:

```text
Hello
```

---

# this внутри объекта

В методах объекта `this` указывает на сам объект.

```javascript
const user = {
  name: "Alex",

  sayHello() {
    console.log(this.name);
  }
};

user.sayHello();
```

Результат:

```text
Alex
```

---

# Копирование объектов

Важно:

Объекты копируются по ссылке.

Пример:

```javascript
const user = {
  name: "Alex"
};

const anotherUser = user;

anotherUser.name = "John";

console.log(user.name);
```

Результат:

```text
John
```

Почему?

Потому что обе переменные ссылаются на один объект.

```
user
 |
 ↓
{
 name: "John"
}
 ↑
 |
anotherUser
```

---

# Поверхностное копирование (Shallow Copy)

## Object.assign()

```javascript
const user = {
  name: "Alex",
  age: 25
};

const copy = Object.assign({}, user);
```

Теперь:

```javascript
copy.name = "John";
```

Не изменит оригинал.

---

## Spread оператор

Самый популярный способ:

```javascript
const copy = {
  ...user
};
```

---

Но важно:

Spread делает только поверхностную копию.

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

Вложенный объект остался общей ссылкой.

---

# Проверка существования свойства

## in

```javascript
"name" in user;
```

Результат:

```text
true
```

---

## hasOwnProperty()

Проверяет собственные свойства объекта:

```javascript
user.hasOwnProperty("name");
```

Результат:

```text
true
```

---

# Перебор объекта

## Object.keys()

Возвращает массив ключей.

```javascript
const user = {
  name: "Alex",
  age: 25
};

Object.keys(user);
```

Результат:

```javascript
[
  "name",
  "age"
]
```

---

## Object.values()

Возвращает значения:

```javascript
Object.values(user);
```

Результат:

```javascript
[
  "Alex",
  25
]
```

---

## Object.entries()

Возвращает пары ключ-значение:

```javascript
Object.entries(user);
```

Результат:

```javascript
[
  ["name", "Alex"],
  ["age", 25]
]
```

---

# Деструктуризация объекта

Позволяет достать свойства:

```javascript
const user = {
  name: "Alex",
  age: 25
};

const { name, age } = user;
```

Теперь:

```javascript
console.log(name);
```

Результат:

```text
Alex
```

---

# Заморозка объекта

## Object.freeze()

Запрещает изменять объект.

```javascript
const user = {
  name: "Alex"
};

Object.freeze(user);

user.name = "John";
```

Изменение не произойдет.

---

## Object.seal()

Запрещает добавлять и удалять свойства, но разрешает менять существующие.

```javascript
Object.seal(user);
```

---

# Объекты являются ссылочным типом

Примитивы:

```javascript
let a = 10;
let b = a;

b = 20;

console.log(a);
```

Результат:

```text
10
```

---

Объекты:

```javascript
let a = {
  value: 10
};

let b = a;

b.value = 20;

console.log(a.value);
```

Результат:

```text
20
```

---

# Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
const a = {
  value: 10
};

const b = a;

b.value = 20;

console.log(a.value);
```

Ответ:

```text
20
```

Почему?

Потому что `a` и `b` хранят ссылку на один объект.

---

# Еще вопрос

Как сделать копию объекта?

Ответ:

```javascript
const copy = {
  ...object
};
```

Но нужно помнить:

> Spread создает только поверхностную копию.

Для глубокого копирования можно использовать:

```javascript
structuredClone(object);
```

---

# Где используются объекты?

- хранение данных;
- API ответы;
- React state;
- настройки приложений;
- классы;
- JSON;
- конфигурационные файлы.

---

# Что сказать на собеседовании

> Объект в JavaScript — это структура данных, которая хранит свойства в формате ключ-значение. Объекты являются ссылочным типом, поэтому при копировании передается ссылка, а не новая копия. Для копирования используют spread или Object.assign, но они делают только поверхностное копирование. Объекты могут содержать методы, а внутри методов `this` обычно указывает на сам объект.

---

# Запомнить

- ✅ Объект хранит данные в формате ключ: значение.
- ✅ Объекты копируются по ссылке.
- ✅ `.` и `[]` используются для доступа к свойствам.
- ✅ Методы объекта — это функции внутри объекта.
- ✅ `this` внутри метода указывает на объект.
- ✅ Spread делает поверхностную копию.
- ✅ `Object.keys`, `values`, `entries` используются для перебора объектов.
- ✅ Объекты являются ссылочным типом.