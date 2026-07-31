# keyof

## Что такое keyof?

`keyof` — это оператор TypeScript, который получает все ключи объекта и превращает их в union type.


Пример:


```ts
interface User {

 name:string;

 age:number;

}


type UserKeys = keyof User;
```


Результат:


```ts
"name" | "age"
```


---

# Зачем нужен keyof?


Чтобы TypeScript знал:

- какие свойства существуют
- какие ключи разрешены
- безопасно работать с объектами


---

# Пример без keyof


```ts
function getValue(
 obj:any,
 key:string
){

 return obj[key];

}
```


Проблема:


```ts
getValue(user,"email");
```


Ошибки не будет.


---

# С keyof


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


Теперь:


```ts
getValue(
 user,
 "name"
);
```


OK.


Но:


```ts
getValue(
 user,
 "email"
);
```


Ошибка.


---

# keyof с type


```ts
type User = {

name:string;

age:number;

};


type Keys = keyof User;
```


Получаем:


```ts
"name" | "age"
```


---

# keyof с typeof


Можно получить ключи существующего объекта.


```ts
const user = {

name:"Alex",

age:25

};


type UserKeys = keyof typeof user;
```


Результат:


```ts
"name" | "age"
```


---

# keyof и Object.keys


Проблема:


```ts
Object.keys(user);
```


Возвращает:


```ts
string[]
```


TypeScript не знает реальные ключи.


---

Решение:


```ts
const keys =
Object.keys(user) as Array<keyof typeof user>;
```


---

# keyof с массивами


```ts
type ArrayKeys = keyof string[];
```


Получим:


```ts
"length" | "push" | "map" ...
```


---

# keyof с Generics


Очень частая комбинация:


```ts
function pluck<
 T,
 K extends keyof T
>(
 obj:T,
 key:K
){

 return obj[key];

}
```


---

# keyof и mapped types


Используется в utility types.


Например:


```ts
type Optional<T> = {

[K in keyof T]?: T[K]

}
```


Работает как:


```ts
Partial<T>
```


---

# keyof vs typeof


## keyof


Получает ключи типа:


```ts
keyof User
```


Результат:


```ts
"name" | "age"
```


---

## typeof


Получает тип значения:


```ts
typeof user
```


Результат:


```ts
{
 name:string;
 age:number;
}
```


---

# keyof vs Object.keys


| keyof | Object.keys |
|-|-|
| На этапе компиляции | Во время выполнения |
| TypeScript | JavaScript |
| Возвращает union типов | Возвращает массив строк |


---

# Частые вопросы


## Что возвращает keyof?


Ответ:


> keyof возвращает union всех ключей объекта.


---

## Для чего нужен keyof?


Ответ:


> Для безопасной работы с объектами и ограничения ключей в generic функциях.


---

## Что делает K extends keyof T?


Ответ:


> Ограничивает K только ключами объекта T.


---

# Коротко


```
keyof

→ получает ключи объекта

→ создает union

→ используется с generics

→ K extends keyof T

→ основа многих utility types
```