# Type

## Что такое type?

`type` — это создание собственного типа в TypeScript.


Используется для:

- объектов
- union типов
- intersection типов
- примитивов
- функций
- сложных структур


---

# Синтаксис


```ts
type TypeName = Type;
```


Пример:


```ts
type User = {

 name:string;

 age:number;

};
```


---

# Type для объекта


```ts
type User = {

 id:number;

 name:string;

};


const user:User = {

 id:1,

 name:"Alex"

};
```


---

# Type для примитивов


```ts
type ID = string | number;


let id:ID;


id = 10;

id = "abc";
```


---

# Union types


Один из главных случаев использования.


```ts
type Status =
"loading" |
"success" |
"error";
```


Теперь:


```ts
let status:Status;


status="loading";

status="done"; // ошибка
```


---

# Intersection types


Объединение типов:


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

# Type для функций


```ts
type Callback = (
 value:string
) => void;
```


Использование:


```ts
const log:Callback = (value)=>{

 console.log(value);

};
```


---

# Type alias


Можно создавать псевдонимы:


```ts
type ID = string;


let userId:ID;
```


---

# Type vs Interface


| | Type | Interface |
|-|-|-|
| Object | ✅ | ✅ |
| Union | ✅ | ❌ |
| Primitive | ✅ | ❌ |
| Function | ✅ | ❌ |
| Extends | через `&` | через extends |
| Merge | ❌ | ✅ |


---

# Type нельзя расширять?


Можно:


```ts
type User = {

name:string;

};


type Admin =
User & {

role:string;

};
```


---

# Частые ошибки


## Ошибка 1


Создавать простой type вместо union:


Плохо:


```ts
type Status = string;
```


Лучше:


```ts
type Status =
"success" |
"error";
```


---

# Когда использовать type?


Используй для:


```
union

intersection

function types

complex types

utility types
```


---

# Частый вопрос


## Что выбрать interface или type?


Ответ:


> Для объектов обычно используют interface. Для сложных комбинаций типов, union и intersection — type.


---

# Коротко


```
type

→ создание нового типа

→ поддерживает union

→ поддерживает intersection

→ подходит для сложных типов
```