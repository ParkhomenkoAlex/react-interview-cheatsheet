# Generics

## Что такое Generics?

`Generics` — это возможность создавать переиспользуемый код, который работает с разными типами, сохраняя типизацию.


Простыми словами:


> Generic — это переменная для типа.


Как обычная переменная хранит значение:


```ts
let value = 10;
```


Generic хранит тип:


```ts
<T>
```


---

# Зачем нужны Generics?


Проблема:


```ts
function identity(value:any){

 return value;

}
```


Тип теряется.


```ts
const result = identity("hello");
```


TypeScript не знает точно, что это `string`.


---

С generic:


```ts
function identity<T>(
 value:T
):T {

 return value;

}
```


Теперь:


```ts
const text = identity("hello");
```


TypeScript понимает:


```ts
string
```


---

# Синтаксис


```ts
function name<T>(
 value:T
){

}
```


`T` — принятое обозначение типа.


Но можно:


```ts
function name<Type>(value:Type){

}
```


---

# Generic function


Пример:


```ts
function first<T>(
 arr:T[]
):T {

 return arr[0];

}
```


Использование:


```ts
first<number>([1,2,3]);

first<string>(["a","b"]);
```


---

# Type inference в Generics


Не обязательно писать тип:


```ts
first([1,2,3]);
```


TypeScript сам определит:


```ts
T = number
```


---

# Несколько generic типов


```ts
function pair<T,U>(
 first:T,
 second:U
){

 return {
  first,
  second
 };

}
```


Использование:


```ts
pair(
 "Alex",
 25
);
```


Получим:


```ts
{
 first:string;
 second:number;
}
```


---

# Generic interface


Пример:


```ts
interface Response<T>{

 data:T;

 status:number;

}
```


Использование:


```ts
interface User{

name:string;

}


const response:
Response<User>;
```


Получаем:


```ts
{
 data:User;
 status:number;
}
```


---

# Generic type


```ts
type Box<T> = {

 value:T;

};
```


Использование:


```ts
const box:Box<number> = {

 value:10

};
```


---

# Generic constraints


Используется вместе с `extends`.


Пример:


```ts
function length<T extends string>(
 value:T
){

 return value.length;

}
```


Теперь:


```ts
length("hello");
```


ОК.


```ts
length(123);
```


Ошибка.


---

# Generic с interface


```ts
interface HasId {

 id:number;

}


function getId<T extends HasId>(
 item:T
){

 return item.id;

}
```


Можно:


```ts
getId({

 id:1,

 name:"Alex"

});
```


---

# Generic с keyof


Очень популярный паттерн.


```ts
function getProperty<
 T,
 K extends keyof T
>(
 obj:T,
 key:K
){

 return obj[key];

}
```


Пример:


```ts
const user = {

name:"Alex",

age:25

};


getProperty(user,"name");
```


---

# Generic в React


## useState


```tsx
const [
 user,
 setUser
] = useState<User | null>(null);
```


---

## useRef


```tsx
const inputRef =
useRef<HTMLInputElement>(null);
```


---

## Props


```tsx
interface Props<T>{

data:T;

}


function List<T>(
props:Props<T>
){

}
```


---

# Generic vs any


| any | Generic |
|-|-|
| Теряет типизацию | Сохраняет тип |
| Нет проверки | Есть проверка |
| Быстро | Безопасно |


---

# Частые ошибки


## Ошибка 1


Использовать any вместо generic:


Плохо:


```ts
function get(value:any){

}
```


Лучше:


```ts
function get<T>(value:T){

}
```


---

## Ошибка 2


Слишком сложные generic


Плохо:


```ts
function test<
 T extends A & B & C
>()
```


Если можно сделать проще.


---

# Частые вопросы


## Что такое generic?


Ответ:


> Generic позволяет создавать компоненты, функции и типы, которые работают с разными типами, сохраняя информацию о типе.


---

## Зачем нужен T?


Ответ:


> T — placeholder для типа, который будет определен при использовании.


---

# Коротко


```
Generics

→ параметр типа

→ сохраняет типизацию

→ переиспользуемый код

→ <T>

→ часто используется с extends и keyof
```