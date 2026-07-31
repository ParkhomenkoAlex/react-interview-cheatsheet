# extends

## Что такое extends?

`extends` — это ключевое слово TypeScript, которое позволяет одному типу наследовать другой тип.

Используется для:

- расширения interface
- ограничения generics
- работы с классами


---

# extends в interface


Самый частый случай.


Пример:


```ts
interface User {

 name:string;

}


interface Admin extends User {

 role:string;

}
```


Теперь `Admin` содержит:


```ts
{
 name:string;
 role:string;
}
```


Использование:


```ts
const admin:Admin = {

 name:"Alex",

 role:"admin"

};
```


---

# Несколько extends


Interface может наследовать несколько типов:


```ts
interface User {

 name:string;

}


interface Permission {

 canEdit:boolean;

}


interface Admin 
extends User, Permission {

 role:string;

}
```


Результат:


```ts
{
 name:string;
 canEdit:boolean;
 role:string;
}
```


---

# extends в type


Для `type` используется intersection `&`.


Interface:


```ts
interface User {

 name:string;

}


interface Admin 
extends User {

 role:string;

}
```


Type:


```ts
type User = {

 name:string;

};


type Admin = User & {

 role:string;

};
```


---

# extends в Generics


Очень важное применение.


`extends` ограничивает тип.


Пример:


```ts
function getLength<T extends string>(
 value:T
){

 return value.length;

}
```


Теперь можно передать только:


```ts
getLength("hello");
```


Но:


```ts
getLength(123);
```


Ошибка.


---

# Generic constraint


Без extends:


```ts
function getName<T>(value:T){

 return value.name;

}
```


Ошибка:


```
Property 'name' does not exist on type T
```


TypeScript не знает, что у T есть `name`.


---

С extends:


```ts
interface HasName {

 name:string;

}


function getName<T extends HasName>(
 value:T
){

 return value.name;

}
```


Теперь:


```ts
getName({
 name:"Alex",
 age:25
});
```


Работает.


---

# extends с keyof


Частая комбинация.


```ts
function getValue<
 T,
 K extends keyof T
>(
 obj:T,
 key:K
){

 return obj[key];

}
```


Использование:


```ts
const user = {

 name:"Alex",

 age:25

};


getValue(user,"name");
```


Работает.


Но:


```ts
getValue(user,"email");
```


Ошибка.


---

# extends в условных типах


Пример:


```ts
type IsString<T> =
T extends string
? true
: false;
```


Проверка:


```ts
type A = IsString<string>;


// true
```


```ts
type B = IsString<number>;


// false
```


---

# extends в классах


TypeScript поддерживает наследование классов:


```ts
class Animal {

move(){

}

}


class Dog extends Animal {

bark(){

}

}
```


---

# extends vs implements


| extends | implements |
|-|-|
| Наследует реализацию | Проверяет структуру |
| Для классов и interface | Только class |
| Получает свойства и методы | Обязан реализовать методы |


Пример:


```ts
interface User {

name:string;

}


class Person implements User {

name:string = "Alex";

}
```


---

# Частые вопросы


## Что делает extends в TypeScript?


Ответ:


> extends позволяет расширять существующий тип или ограничивать generic параметр.


---

## Чем extends отличается от &?


extends:


```ts
interface Admin extends User {}
```


Создает наследование.


&:


```ts
type Admin = User & Role;
```


Создает объединение типов.


---

# Коротко


```
extends

→ наследование interface

→ ограничение generic типов

→ проверка совместимости

→ используется вместе с keyof и conditional types
```