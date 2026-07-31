## Object.keys()

Возвращает массив **ключей** объекта.

```js
const user = {
  name: "Alex",
  age: 25,
};

Object.keys(user);
```

Результат:

```js
["name", "age"]
```

---

# Object.values()

Возвращает массив **значений** объекта.

```js
Object.values(user);
```

Результат:

```js
["Alex", 25]
```

---

# Object.entries()

Возвращает массив пар **[ключ, значение]**.

```js
Object.entries(user);
```

Результат:

```js
[
  ["name", "Alex"],
  ["age", 25],
];
```

Часто используется с `for...of`.

```js
for (const [key, value] of Object.entries(user)) {
  console.log(key, value);
}
```

---

# Object.fromEntries()

Преобразует массив пар обратно в объект.

```js
const entries = [
  ["name", "Alex"],
  ["age", 25],
];

const user = Object.fromEntries(entries);
```

Результат:

```js
{
  name: "Alex",
  age: 25
}
```

---

# Object.assign()

Копирует свойства объектов.

```js
const user = {
  name: "Alex",
};

const copy = Object.assign({}, user);
```

Также объединяет объекты.

```js
Object.assign({}, obj1, obj2);
```

---

# Object.freeze()

Запрещает любые изменения объекта.

```js
const user = {
  name: "Alex",
};

Object.freeze(user);

user.name = "Bob";
user.age = 30;
```

Изменения не произойдут.

---

# Object.seal()

Запрещает добавлять и удалять свойства, но позволяет менять существующие.

```js
const user = {
  name: "Alex",
};

Object.seal(user);

user.name = "Bob"; // ✅
user.age = 25;     // ❌
delete user.name;  // ❌
```

---

# Object.hasOwn()

Проверяет, есть ли **собственное** свойство у объекта.

```js
const user = {
  name: "Alex",
};

Object.hasOwn(user, "name");
```

```
true
```

---

# hasOwnProperty()

Аналогичная проверка.

```js
user.hasOwnProperty("name");
```

> На современных проектах чаще используют `Object.hasOwn()`.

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

Возвращает prototype объекта.

```js
Object.getPrototypeOf(obj);
```

---

# Object.setPrototypeOf()

Меняет prototype объекта.

```js
Object.setPrototypeOf(obj, prototype);
```

---

# Object.is()

Проверяет значения почти как `===`, но с особенностями.

```js
Object.is(NaN, NaN);
```

```
true
```

```js
Object.is(+0, -0);
```

```
false
```

---

# Object.defineProperty()

Создает или изменяет свойство объекта.

```js
Object.defineProperty(user, "id", {
  value: 1,
  writable: false,
});
```

---

# Object.defineProperties()

Позволяет определить сразу несколько свойств.

```js
Object.defineProperties(user, {
  id: {
    value: 1,
  },
  role: {
    value: "admin",
  },
});
```

---

# Object.getOwnPropertyDescriptor()

Возвращает описание свойства.

```js
Object.getOwnPropertyDescriptor(user, "name");
```

Результат:

```js
{
  value: "Alex",
  writable: true,
  enumerable: true,
  configurable: true
}
```

---

# Частые вопросы

### Чем отличаются Object.keys(), values() и entries()?

```js
Object.keys(obj);    // ключи
Object.values(obj);  // значения
Object.entries(obj); // [ключ, значение]
```

---

### Чем отличается Object.freeze() от Object.seal()?

**freeze**

- ❌ нельзя изменять
- ❌ нельзя добавлять
- ❌ нельзя удалять

**seal**

- ✅ можно изменять
- ❌ нельзя добавлять
- ❌ нельзя удалять

---

### Чем Object.assign() отличается от spread?

Оба создают поверхностную копию.

```js
Object.assign({}, obj);

{ ...obj }
```

В современном коде чаще используют `spread`.

---

### Для чего нужен Object.fromEntries()?

Преобразует

```js
[
  ["a", 1],
  ["b", 2],
]
```

в

```js
{
  a: 1,
  b: 2
}
```

---

### Что делает Object.hasOwn()?

Проверяет наличие собственного свойства объекта (без учета prototype).

---

# Что сказать на собеседовании

> Объект в JavaScript имеет набор встроенных методов. Чаще всего используются `Object.keys()`, `Object.values()`, `Object.entries()` для получения данных объекта, `Object.assign()` и spread для копирования, `Object.freeze()` и `Object.seal()` для ограничения изменений, а также `Object.create()` и методы работы с prototype.

---

# Запомнить

- ✅ `Object.keys()` → массив ключей.
- ✅ `Object.values()` → массив значений.
- ✅ `Object.entries()` → массив `[ключ, значение]`.
- ✅ `Object.fromEntries()` → массив → объект.
- ✅ `Object.assign()` → копирование/объединение объектов.
- ✅ `Object.freeze()` → объект полностью неизменяем.
- ✅ `Object.seal()` → можно менять существующие свойства, нельзя добавлять/удалять.
- ✅ `Object.hasOwn()` → проверка собственного свойства.
- ✅ `Object.create()` → создать объект с указанным prototype.
- ✅ `Object.getPrototypeOf()` / `Object.setPrototypeOf()` → работа с prototype.
- ✅ `Object.is()` → сравнение значений (учитывает `NaN` и `+0/-0`).
- ✅ `Object.defineProperty()` → создание и настройка свойств объекта.