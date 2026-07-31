**WeakMap** — это коллекция, похожая на `Map`, но с одним важным отличием:

> Ключами в `WeakMap` могут быть **только объекты**.

Кроме того, если на объект больше нет ссылок, JavaScript может автоматически удалить его из памяти вместе с записью в `WeakMap`.

---

## Создание WeakMap

```javascript
const weakMap = new WeakMap();
```

---

## Добавление элементов

Используется метод:

```javascript
set()
```

Пример:

```javascript
const user = {
  name: "Alex"
};

const weakMap = new WeakMap();

weakMap.set(user, "Admin");

console.log(weakMap.get(user));
```

Результат:

```text
Admin
```

---

## Ключом может быть только объект

Работает:

```javascript
const user = {};

const weakMap = new WeakMap();

weakMap.set(user, "Admin");
```

Не работает:

```javascript
const weakMap = new WeakMap();

weakMap.set("name", "Alex");
```

Результат:

```text
TypeError
```

---

## Основные методы

Добавить значение:

```javascript
weakMap.set(key, value);
```

Получить значение:

```javascript
weakMap.get(key);
```

Проверить наличие:

```javascript
weakMap.has(key);
```

Удалить:

```javascript
weakMap.delete(key);
```

---

## Почему WeakMap называется "Weak"?

Рассмотрим пример.

```javascript
let user = {
  name: "Alex"
};

const weakMap = new WeakMap();

weakMap.set(user, "Admin");
```

Пока существует переменная `user`, объект находится в памяти.

```text
user
 │
 ▼
{ name: "Alex" }
```

Теперь:

```javascript
user = null;
```

Получается:

```text
null
```

На объект больше нет ссылок.

JavaScript может удалить его из памяти.

Запись в `WeakMap` тоже исчезнет автоматически.

---

# Что такое WeakSet?

**WeakSet** — это коллекция, похожая на `Set`, но она хранит **только объекты**.

Если объект больше нигде не используется, он автоматически удаляется из памяти и из `WeakSet`.

---

## Создание WeakSet

```javascript
const weakSet = new WeakSet();
```

---

## Добавление объекта

```javascript
const user = {
  name: "Alex"
};

const weakSet = new WeakSet();

weakSet.add(user);

console.log(weakSet.has(user));
```

Результат:

```text
true
```

---

## Можно хранить только объекты

Работает:

```javascript
const weakSet = new WeakSet();

weakSet.add({});
```

Не работает:

```javascript
const weakSet = new WeakSet();

weakSet.add(1);
```

Результат:

```text
TypeError
```

---

## Основные методы

Добавить:

```javascript
weakSet.add(object);
```

Проверить:

```javascript
weakSet.has(object);
```

Удалить:

```javascript
weakSet.delete(object);
```

---

# Отличия Map и WeakMap

| Map | WeakMap |
|------|----------|
| Ключом может быть любой тип | Ключом может быть только объект |
| Можно перебирать (`for...of`) | Нельзя перебирать |
| Есть `size` | Нет `size` |
| Не удаляет записи автоматически | Записи удаляются сборщиком мусора |

---

# Отличия Set и WeakSet

| Set | WeakSet |
|------|----------|
| Хранит любые значения | Хранит только объекты |
| Можно перебирать | Нельзя перебирать |
| Есть `size` | Нет `size` |
| Не удаляет записи автоматически | Записи удаляются сборщиком мусора |

---

# Почему нельзя перебирать WeakMap и WeakSet?

Представь:

```javascript
let user = {
  name: "Alex"
};

const weakMap = new WeakMap();

weakMap.set(user, "Admin");
```

В любой момент JavaScript может удалить объект из памяти.

Если бы можно было написать:

```javascript
for (const item of weakMap) {
  console.log(item);
}
```

то во время перебора элементы могли бы исчезнуть.

Чтобы избежать такой ситуации, `WeakMap` и `WeakSet` нельзя перебирать.

---

# Где используются?

- хранение приватных данных объектов;
- кэширование;
- хранение метаданных объектов;
- чтобы не мешать сборщику мусора освобождать память.

---

# Самые популярные вопросы на собеседовании

## Чем отличается WeakMap от Map?

Ответ:

- ключами могут быть только объекты;
- записи автоматически удаляются, если объект больше нигде не используется;
- нельзя получить размер (`size`);
- нельзя перебирать.

---

## Чем отличается WeakSet от Set?

Ответ:

- хранит только объекты;
- автоматически очищается сборщиком мусора;
- нельзя перебирать;
- нет свойства `size`.

---

## Что выведет код?

```javascript
const weakMap = new WeakMap();

weakMap.set("name", "Alex");
```

Ответ:

```text
TypeError
```

Почему?

Потому что ключом в `WeakMap` может быть только объект.

---

# Что сказать на собеседовании

> `WeakMap` и `WeakSet` — это специальные коллекции JavaScript, которые работают только с объектами. Их главное преимущество в том, что они не препятствуют сборщику мусора: если объект больше нигде не используется, он автоматически удаляется вместе с записью в коллекции. Поэтому `WeakMap` и `WeakSet` нельзя перебирать и у них нет свойства `size`.

---

# Запомнить

- ✅ `WeakMap` хранит пары «объект → значение».
- ✅ Ключом в `WeakMap` может быть только объект.
- ✅ `WeakSet` хранит только объекты.
- ✅ `WeakMap` и `WeakSet` нельзя перебирать.
- ✅ У них нет свойства `size`.
- ✅ Они не препятствуют сборщику мусора.
- ✅ Используются для кэширования и хранения приватных данных объектов.