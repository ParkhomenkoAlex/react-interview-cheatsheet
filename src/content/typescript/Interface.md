# Interface

## Что такое interface?

`interface` — это способ описать структуру объекта в TypeScript.

Он определяет:

- какие свойства есть у объекта
- какие у них типы
- какие методы доступны


Пример:

```ts
interface User {
    name: string;
    age: number;
}


const user: User = {
    name: "Alex",
    age: 25
};
```


---

# Синтаксис


```ts
interface InterfaceName {

 property: type;

}
```


Пример:


```ts
interface Product {

 id:number;

 title:string;

 price:number;

}
```


---

# Interface для функций


Можно описывать методы:


```ts
interface User {

 name:string;

 sayHello():void;

}
```


Реализация:


```ts
const user:User = {

 name:"Alex",

 sayHello(){
   console.log("Hello");
 }

};
```


---

# Optional properties


Свойство может быть необязательным:


```ts
interface User {

 name:string;

 age?:number;

}
```


Теперь:


```ts
const user:User = {

 name:"Alex"

};
```


валидно.


---

# readonly


Запрещает изменение:


```ts
interface User {

 readonly id:number;

 name:string;

}
```


```ts
user.id = 10;
```


Ошибка.


---

# Interface inheritance


Interface может расширять другой interface:


```ts
interface Person {

 name:string;

}


interface User extends Person {

 age:number;

}
```


Теперь:


```ts
const user:User = {

 name:"Alex",

 age:25

};
```


---

# Interface merging


Одна из особенностей interface.


Можно объявить несколько раз:


```ts
interface User {

 name:string;

}


interface User {

 age:number;

}
```


TypeScript объединит:


```ts
interface User {

 name:string;

 age:number;

}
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

# Когда использовать interface?


Хорошо подходит для:


## Объекты


```ts
interface User {

 id:number;

 name:string;

}
```


## Props компонентов


```tsx
interface ButtonProps {

 title:string;

 onClick():void;

}
```


## API модели


```ts
interface Response {

 data:string;

}
```


---

# Частые ошибки


## Ошибка 1

Использовать interface для union:


Плохо:


```ts
interface Status {

 "loading" |
 "success"

}
```


Для этого:


```ts
type Status =
"loading" |
"success";
```


---

## Ошибка 2

Забыть optional


Плохо:


```ts
interface User {

    avatar:string;

}
```


Если avatar может отсутствовать:


```ts
avatar?:string;
```


---

# Частый вопрос на собеседовании


## Можно ли расширять interface?


Да:


```ts
interface A {}

interface B extends A {}
```


---

## Можно ли объединять interface?


Да:


```ts
interface User {}

interface User {}
```


TypeScript объединит их.


---

# Коротко


```
interface

→ описание структуры объекта

→ поддерживает extends

→ поддерживает merging

→ часто используется для React props и моделей данных
```