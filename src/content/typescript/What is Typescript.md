`TypeScript` — это язык программирования, который является надстройкой над JavaScript и добавляет статическую типизацию.


Простыми словами:

> TypeScript = JavaScript + проверка типов + дополнительные возможности.


TypeScript код компилируется в обычный JavaScript, который выполняется в браузере или Node.js.


---

# Зачем нужен TypeScript?


Основные преимущества:


## 1. Поиск ошибок до запуска


JavaScript:


```js
const age = 25;

age.toUpperCase();
```


Ошибка появится только во время выполнения.


TypeScript:


```ts
const age:number = 25;

age.toUpperCase();
```


Ошибка будет найдена сразу.


---

## 2. Автодополнение


TypeScript знает структуру данных:


```ts
interface User {
 name:string;
 age:number;
}

const user:User = {
 name:"Alex",
 age:25
};

user.
```

IDE покажет:

```
user.name

user.age
```

---

## 3. Безопасный рефакторинг

Например, изменили название свойства:

```ts
user.name
```

TypeScript покажет все места, где нужно сделать изменения.

---

# TypeScript vs JavaScript


| JavaScript | TypeScript |
|-|-|
| Динамическая типизация | Статическая типизация |
| Ошибки во время выполнения | Ошибки до запуска |
| Нет проверки типов | Есть проверка типов |
| Быстрее начать | Требует описания типов |


---

# Как работает TypeScript?


Процесс:

```
TypeScript файл
.ts
↓
TypeScript Compiler
tsc
↓
JavaScript
.js
↓
Browser / Node.js
```

Браузер НЕ выполняет TypeScript напрямую.

---

# Типизация

TypeScript позволяет указывать типы:


```ts
let name:string = "Alex";
let age:number = 25;
let active:boolean = true;
```

---

# Основные типы

## string


```ts
let name:string = "Alex";
```


---

## number


```ts
let age:number = 25;
```


---

## boolean


```ts
let isActive:boolean = true;
```


---

## array


```ts
const numbers:number[] = [
1,
2,
3
];
```


или:


```ts
const numbers:Array<number> = [
1,
2,
3
];
```


---

## object


```ts
const user:{
 name:string;
 age:number;
} = {

 name:"Alex",

 age:25

};
```


---

# Type inference


TypeScript умеет сам определять тип.


Пример:


```ts
const age = 25;
```


TypeScript понимает:


```ts
number
```


Не обязательно писать:


```ts
const age:number = 25;
```


---

# Interface


Используется для описания структуры объектов.


```ts
interface User {
 name:string;
 age:number;
}

const user:User = {
 name:"Alex",
 age:25
};
```

---
# Type

Создание собственных типов:

```ts
type Status =
"loading" |
"success" |
"error";
```

Использование:

```ts
let status:Status;
```
---

# Interface vs Type

| | Interface | Type |
|-|-|-|
| Объекты | ✅ | ✅ |
| Union | ❌ | ✅ |
| Intersection | ❌ | ✅ |
| Extends | ✅ | через `&` |
| Declaration merging | ✅ | ❌ |

---

# Union Types

Несколько возможных типов:

```ts
let id:string | number;

id = 10;
id = "abc";
```

---

# Intersection Types

Объединение нескольких типов:

```ts
type User = {
name:string;
};

type Admin = {
role:string;
};

type AdminUser =
User & Admin;
```


Результат:

```ts
{
 name:string;
 role:string;
}
```

---

# Generics


Позволяют создавать переиспользуемый код.


Пример:


```ts
function identity<T>(
 value:T
):T {

 return value;

}
```


Использование:


```ts
identity<string>("hello");

identity<number>(10);
```


---

# Any


Отключает проверку типов.


```ts
let value:any;
value.name;
value();
```
TypeScript ничего не проверяет.

Использовать осторожно.

---

# Unknown

Безопасный вариант `any`.

```ts
let value:unknown;
```

Перед использованием нужно проверить тип:


```ts
if(typeof value === "string"){

 value.length;

}
```


---

# Never


Тип для значения, которое никогда не происходит.


Пример:


```ts
function error():never{

 throw new Error();

}
```


---

# Void


Функция ничего не возвращает.


```ts
function log():void{

 console.log("hello");

}
```


---

# Enum


Набор именованных значений.


```ts
enum Role {

 Admin,

 User

}
```


Использование:


```ts
Role.Admin
```


---

# Utility Types


TypeScript имеет встроенные инструменты изменения типов.


---

## Partial


Делает поля необязательными:


```ts
Partial<User>
```


---

## Pick


Выбирает поля:


```ts
Pick<User,"name">
```


---

## Omit


Удаляет поля:


```ts
Omit<User,"age">
```


---

## Readonly


Делает свойства readonly:


```ts
Readonly<User>
```


---

# keyof


Получает ключи объекта:


```ts
interface User {

name:string;

age:number;

}


type Keys = keyof User;
```


Результат:


```ts
"name" | "age"
```


---

# Type guards


Проверка типа:


```ts
typeof

instanceof

in
```


Пример:


```ts
if(typeof value === "string"){

 console.log(value.length);

}
```


---

# TypeScript в React


## Типизация props


```tsx
interface Props {

 title:string;

}


function Button({
 title
}:Props){

 return (
  <button>
   {title}
  </button>
 );

}
```


---

## Типизация useState


```tsx
const [
 user,
 setUser
] = useState<User | null>(null);
```


---

## Типизация useRef


```tsx
const inputRef =
useRef<HTMLInputElement>(null);
```


---

## Типизация children


```tsx
interface Props {

 children:React.ReactNode;

}
```


---

# tsconfig.json


Главный конфигурационный файл TypeScript.


Пример:


```json
{
 "compilerOptions": {
   "strict": true
 }
}
```


Основные настройки:


```
strict

target

module

jsx

paths

baseUrl
```


---

# Strict mode


Включает строгую проверку.


Например:


```ts
let name:string;


name = null;
```


При strict:


ошибка.


---

# Частые вопросы на собеседовании


## Что такое TypeScript?


> TypeScript — это надстройка над JavaScript, которая добавляет статическую типизацию и компилируется в JavaScript.


---

## Почему использовать TypeScript?


> Для поиска ошибок раньше, улучшения автодополнения и безопасного масштабирования проекта.


---

## TypeScript заменяет JavaScript?


Нет.


TypeScript компилируется в JavaScript.


---

## Что такое interface?


> Способ описать структуру объекта.


---

## Разница any и unknown?


> Any отключает проверки типов, unknown требует проверки перед использованием.


---

## Разница type и interface?


> Interface чаще используется для объектов, type подходит для union, intersection и сложных типов.


---

# Коротко


```
TypeScript

→ JavaScript + типы

→ компилируется в JS

→ ловит ошибки заранее

→ улучшает автокомплит

→ помогает масштабировать проекты

Основы:

types

interface

type

generics

union

utility types

keyof

unknown

any

never
```