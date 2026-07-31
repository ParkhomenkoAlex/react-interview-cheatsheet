# Enum

## Что такое enum?

`enum` — это специальная конструкция TypeScript для создания набора именованных значений.


Используется когда есть фиксированный список вариантов.


Примеры:

- роли пользователей
- статусы
- типы действий


---

# Синтаксис


```ts
enum Role {

 Admin,

 User,

 Guest

}
```


Использование:


```ts
const role = Role.Admin;
```


---

# Numeric enum


По умолчанию значения — числа.


```ts
enum Status {

 Pending,

 Success,

 Error

}
```


Получится:


```ts
{
 Pending:0,
 Success:1,
 Error:2
}
```


---

# String enum


Чаще используется в проектах.


```ts
enum Status {

 Pending = "pending",

 Success = "success",

 Error = "error"

}
```


Использование:


```ts
const status =
Status.Success;
```


---

# Enum в функциях


```ts
enum Role {

 Admin="admin",

 User="user"

}


function checkRole(
 role:Role
){

}
```


Использование:


```ts
checkRole(Role.Admin);
```


---

# Enum vs Union Type


Очень частый вопрос.


Enum:


```ts
enum Status {

 Success="success",

 Error="error"

}
```


Union:


```ts
type Status =
"success" |
"error";
```


---

# Разница


| | Enum | Union |
|-|-|-|
| Создается JavaScript код | ✅ | ❌ |
| Только TypeScript | ❌ | ✅ |
| Можно использовать во runtime | ✅ | ❌ |
| Размер бандла | больше | меньше |


---

# Почему часто выбирают union?


Современный TypeScript чаще использует:


```ts
type Status =
"loading" |
"success" |
"error";
```


Причины:

- меньше JavaScript кода
- проще tree-shaking
- лучше работает с TypeScript


---

# Enum и React


Пример:


```ts
enum Theme {

 Dark="dark",

 Light="light"

}
```


Компонент:


```tsx
<ThemeButton
 theme={Theme.Dark}
/>
```


---

# Const enum


TypeScript позволяет:


```ts
const enum Direction {

 Up,

 Down

}
```


После компиляции enum удаляется.


---

# Минусы enum


## 1. Создает runtime объект


Обычный enum:


```ts
enum Role {

 Admin

}
```


создает JavaScript:


```js
var Role;
```


---

## 2. Может усложнять работу


Union часто проще:


```ts
type Role =
"admin" |
"user";
```


---

# Когда использовать enum?


Хорошо подходит:


✅ когда значения нужны во время выполнения


```ts
Role.Admin
```


✅ когда нужен объект с константами


---

# Когда использовать union?


Чаще:


```ts
type Status =
"success" |
"error";
```


---

# Частые вопросы


## Что такое enum?


Ответ:


> Enum — это набор именованных констант, который позволяет работать с ограниченным количеством значений.


---

## Enum или union?


Ответ:


> В современном TypeScript чаще используют union types, потому что они не создают дополнительный JavaScript код.


---

# Коротко


```
enum

→ набор именованных значений

→ существует во время выполнения

→ часто заменяется union type

→ используется для фиксированных вариантов
```