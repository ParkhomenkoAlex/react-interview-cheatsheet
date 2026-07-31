# JSON (JavaScript Object Notation)

## Что это?

**JSON (JavaScript Object Notation)** — это текстовый формат обмена данными между клиентом и сервером.

Простыми словами:

> JSON — это строка с данными, которую удобно передавать между разными приложениями.

Чаще всего используется:

- API;
- отправка данных на сервер;
- получение данных с сервера;
- хранение настроек.

---

# Как выглядит JSON?

Пример:

```json
{
  "name": "Alex",
  "age": 25,
  "isAdmin": true
}
```

JSON похож на JavaScript объект, но это **строка в текстовом формате**.

---

# JSON vs JavaScript Object

JavaScript объект:

```javascript
const user = {
  name: "Alex",
  age: 25
};
```

JSON:

```json
{
  "name": "Alex",
  "age": 25
}
```

Главное отличие:

В JSON ключи всегда должны быть в двойных кавычках:

```json
{
  "name": "Alex"
}
```

Нельзя:

```json
{
  name: "Alex"
}
```

---

# Поддерживаемые типы данных JSON

JSON поддерживает только:

## String

```json
{
  "name": "Alex"
}
```

---

## Number

```json
{
  "age": 25
}
```

---

## Boolean

```json
{
  "isAdmin": true
}
```

---

## Null

```json
{
  "value": null
}
```

---

## Object

```json
{
  "user": {
    "name": "Alex"
  }
}
```

---

## Array

```json
{
  "users": [
    "Alex",
    "John"
  ]
}
```

---

# Что нельзя хранить в JSON?

JSON не поддерживает:

## Function

Нельзя:

```javascript
{
  sayHello() {
    console.log("Hello");
  }
}
```

---

## undefined

Нельзя:

```javascript
{
  value: undefined
}
```

---

## Symbol

Нельзя:

```javascript
{
  id: Symbol()
}
```

---

## Date

Дата преобразуется в строку:

```javascript
{
  date: new Date()
}
```

После JSON:

```json
{
  "date": "2026-07-27T10:00:00.000Z"
}
```

---

# JSON.stringify()

## Что делает?

`JSON.stringify()` преобразует JavaScript объект в JSON строку.

Пример:

```javascript
const user = {
  name: "Alex",
  age: 25
};

const json = JSON.stringify(user);

console.log(json);
```

Результат:

```json
{
  "name": "Alex",
  "age": 25
}
```

Но на самом деле это строка:

```javascript
typeof json;
```

Результат:

```text
string
```

---

# Зачем нужен stringify?

Например, отправка данных на сервер:

```javascript
fetch("/users", {
  method: "POST",
  body: JSON.stringify(user)
});
```

HTTP передает текст, поэтому объект нужно преобразовать в JSON.

---

# JSON.parse()

## Что делает?

`JSON.parse()` превращает JSON строку обратно в JavaScript объект.

Пример:

```javascript
const json = '{"name":"Alex","age":25}';

const user = JSON.parse(json);

console.log(user.name);
```

Результат:

```text
Alex
```

---

# Связка stringify + parse

Очень часто используются вместе:

```javascript
const user = {
  name: "Alex"
};

const json = JSON.stringify(user);

const copy = JSON.parse(json);
```

Получаем новый объект.

---

# Копирование объекта через JSON

Популярный старый способ:

```javascript
const copy = JSON.parse(
  JSON.stringify(user)
);
```

Это создает глубокую копию.

---

Но есть минусы:

Не работает с:

- функциями;
- undefined;
- Date;
- Map;
- Set;
- BigInt.

Современный вариант:

```javascript
const copy = structuredClone(user);
```

---

# JSON в API

Например, сервер возвращает:

```json
{
  "id": 1,
  "name": "Alex",
  "posts": [
    {
      "id": 10,
      "title": "Hello"
    }
  ]
}
```

В JavaScript:

```javascript
fetch("/api/user")
  .then(response => response.json())
  .then(data => {
    console.log(data.name);
  });
```

Метод:

```javascript
response.json()
```

делает:

```
JSON → JavaScript object
```

---

# JSON и localStorage

`localStorage` хранит только строки.

Поэтому объект нужно преобразовать.

---

Запись:

```javascript
const user = {
  name: "Alex",
  age: 25
};

localStorage.setItem(
  "user",
  JSON.stringify(user)
);
```

---

Получение:

```javascript
const user = JSON.parse(
  localStorage.getItem("user")
);
```

---

# Форматирование JSON

JSON можно сделать читаемым:

```javascript
JSON.stringify(user, null, 2);
```

Пример:

```json
{
  "name": "Alex",
  "age": 25
}
```

`2` означает количество пробелов для отступов.

---

# Второй параметр stringify

Можно выбрать, какие поля сохранять.

```javascript
const user = {
  name: "Alex",
  age: 25,
  password: "12345"
};

JSON.stringify(
  user,
  ["name", "age"]
);
```

Результат:

```json
{
  "name": "Alex",
  "age": 25
}
```

`password` не попал.

---

# Самый популярный вопрос на собеседовании

Что выведет код?

```javascript
const user = {
  name: "Alex"
};

const json = JSON.stringify(user);

console.log(typeof json);
```

Ответ:

```text
string
```

Почему?

`JSON.stringify()` всегда возвращает строку.

---

# Еще вопрос

Что выведет код?

```javascript
const json = '{"age":25}';

const user = JSON.parse(json);

console.log(typeof user);
```

Ответ:

```text
object
```

Почему?

`JSON.parse()` создает обычный JavaScript объект.

---

# Еще вопрос

Что произойдет?

```javascript
const user = {
  name: "Alex",
  sayHello() {
    console.log("Hello");
  }
};

const json = JSON.stringify(user);

console.log(json);
```

Ответ:

```json
{
  "name": "Alex"
}
```

Почему?

JSON не умеет хранить функции.

---

# Где используется JSON?

- REST API;
- GraphQL ответы;
- localStorage;
- конфигурационные файлы;
- обмен данными между сервисами;
- отправка форм.

---

# Что сказать на собеседовании

> JSON — это текстовый формат обмена данными. Он похож на JavaScript объект, но является строкой и имеет более строгий синтаксис. Для преобразования объекта в JSON используется JSON.stringify(), а для обратного преобразования JSON.parse(). JSON поддерживает только простые типы данных и не может хранить функции, undefined и другие специальные значения.

---

# Запомнить

- ✅ JSON — это строка с данными.
- ✅ Ключи JSON всегда в двойных кавычках.
- ✅ `JSON.stringify()` → объект в JSON.
- ✅ `JSON.parse()` → JSON в объект.
- ✅ API обычно работает через JSON.
- ✅ localStorage хранит JSON через stringify/parse.
- ✅ JSON не поддерживает функции и undefined.
- ✅ `structuredClone()` лучше подходит для глубокого копирования.