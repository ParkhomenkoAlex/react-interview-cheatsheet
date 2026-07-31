# unknown

## Что такое unknown?

`unknown` — это тип в TypeScript, который означает:

> значение неизвестного типа.

Он похож на `any`, но является безопасной версией.


Главная идея:

```
any
→ можно делать что угодно

unknown
→ сначала нужно проверить тип
```


---

# Пример


```ts
let value: unknown;


value = "hello";

value = 10;

value = true;
```


Любое значение можно положить в `unknown`.


---

# Проблема any


```ts
let value:any;


value.toUpperCase();
```


TypeScript разрешит.


Но если:


```ts
value = 10;
```


будет ошибка во время выполнения:


```
value.toUpperCase is not a function
```


---

# unknown безопаснее


```ts
let value:unknown;


value.toUpperCase();
```


TypeScript выдаст ошибку:


```
Object is of type 'unknown'
```


Почему?


Потому что TypeScript не знает тип.


---

# Проверка типа


Перед использованием нужно сделать narrowing:


```ts
let value:unknown;


if(typeof value === "string"){

 console.log(value.toUpperCase());

}
```


Теперь TypeScript знает:


```
value = string
```


---

# unknown vs any


| | any | unknown |
|-|-|-|
| Можно присвоить любое значение | ✅ | ✅ |
| Можно вызвать методы сразу | ✅ | ❌ |
| Нужна проверка типа | ❌ | ✅ |
| Безопасность | ❌ | ✅ |


---

# unknown и функции


Плохо:


```ts
function parse(value:any){

 return value.name;

}
```


Можно получить ошибку.


---

Лучше:


```ts
function parse(value:unknown){

 if(
  typeof value === "object"
 ){

 }

}
```


---

# unknown и API


Частый пример:


```ts
const response:unknown =
await fetchData();
```


Перед использованием:


```ts
if(isUser(response)){

 response.name;

}
```


---

# Type Guard с unknown


```ts
function isString(
 value:unknown
):value is string{

 return typeof value === "string";

}
```


Использование:


```ts
if(isString(value)){

 value.length;

}
```


---

# unknown и присваивание


Можно:


```ts
let value:unknown;


let data = value;
```


Нельзя:


```ts
let text:string = value;
```


Нужно проверить:


```ts
if(typeof value === "string"){

 text = value;

}
```


---

# Когда использовать unknown?


Используй:

✅ данные из API

✅ внешние библиотеки

✅ ошибки в catch

✅ неизвестные данные


---

# Частый вопрос


## Почему unknown лучше any?


Ответ:


> unknown сохраняет безопасность типов. Его нельзя использовать без предварительной проверки типа.


---

# Коротко


```
unknown

→ неизвестный тип

→ можно хранить любое значение

→ нельзя использовать без проверки

→ безопасная альтернатива any
```