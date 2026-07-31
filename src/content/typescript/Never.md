# never

## Что такое never?

`never` — это тип, который означает:

> значение никогда не произойдет.


То есть функция:

- никогда не завершится
- всегда выбрасывает ошибку
- никогда не возвращает значение


---

# Функция с ошибкой


```ts
function error():never{

 throw new Error("Error");

}
```


Функция никогда не возвращает результат.


---

# Бесконечный цикл


```ts
function infinite():never{

 while(true){

 }

}
```


Она никогда не завершится.


---

# never vs void


Очень частый вопрос.


## void


Функция ничего не возвращает:


```ts
function log():void{

 console.log("hello");

}
```


Она завершилась.


---

## never


Функция никогда не завершилась:


```ts
function crash():never{

 throw Error();

}
```


---

# Сравнение


| | void | never |
|-|-|-|
| Функция завершается | ✅ | ❌ |
| Возвращает значение | ❌ | ❌ |
| Никогда не заканчивается | ❌ | ✅ |


---

# never в Union


Пример:


```ts
type Status =
"success" |
"error";
```


Если обработать все варианты:


```ts
function check(
 status:Status
){

 switch(status){

  case "success":
    return;

  case "error":
    return;

 }

}
```


TypeScript понимает:

```
сюда невозможно попасть
```


---

# Exhaustive checking


Очень полезный паттерн.


```ts
function assertNever(
 value:never
){

 throw new Error(
  "Unexpected value"
 );

}
```


Пример:


```ts
type Role =
"admin" |
"user";


function check(role:Role){

 switch(role){

 case "admin":
   break;

 case "user":
   break;

 default:
   assertNever(role);

 }

}
```


Если добавить новый тип:


```ts
"guest"
```


TypeScript покажет ошибку.


---

# never в ошибках


Например:


```ts
function fail(
 message:string
):never{

 throw new Error(message);

}
```


---

# never в TypeScript inference


Иногда появляется:


```ts
const arr = [];
```


TypeScript может определить:


```ts
never[]
```


Если нет информации о типе.


---

# Частый вопрос


## Чем never отличается от void?


Ответ:


> void означает, что функция ничего не возвращает, а never означает, что функция вообще никогда не завершает выполнение.


---

# Коротко


```
never

→ невозможное значение

→ функция никогда не заканчивается

→ используется для ошибок

→ используется для exhaustive checking
```