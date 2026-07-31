# any

## Что такое any?

`any` — это специальный тип TypeScript, который отключает проверку типов.


Простыми словами:


> any говорит TypeScript: "не проверяй это значение".


---

# Пример


```ts
let value:any;


value = "hello";

value = 10;

value = true;
```


Любой тип разрешен.


---

# Проблема any


```ts
let value:any = "hello";


value.toFixed();
```


TypeScript не покажет ошибку.


Но во время выполнения:


```
TypeError
```


---

# any отключает TypeScript


Обычно:


```ts
let age:number = "25";
```


Ошибка.


С any:


```ts
let age:any = "25";
```


Работает.


---

# any распространяется


Очень опасное свойство.


```ts
let value:any;


let user:string = value;
```


TypeScript разрешит.


Проверка типов потеряна.


---

# any vs unknown


## any


```ts
let data:any;


data.foo();

data();

data.name;
```


Все разрешено.


---

## unknown


```ts
let data:unknown;


data.foo();
```


Ошибка.


Нужно:


```ts
if(typeof data === "object"){

}
```


---

# Когда использовать any?


Лучше избегать.


Но допустимо:


## Миграция JavaScript → TypeScript


```ts
const oldCode:any;
```


---

## Библиотеки без типов


```ts
declare const library:any;
```


---

## Временное решение


Например:


```ts
// TODO добавить типизацию
const data:any;
```


---

# Почему any плохо?


Потому что:


```
TypeScript

↓

any

↓

проверка отключена
```


Ошибки появляются только в runtime.


---

# any vs unknown


| | any | unknown |
|-|-|-|
| Любое значение | ✅ | ✅ |
| Использование без проверки | ✅ | ❌ |
| Безопасность | ❌ | ✅ |
| Рекомендуется | редко | чаще |


---

# Частый вопрос


## Почему не стоит использовать any?


Ответ:


> any отключает преимущества TypeScript и возвращает поведение обычного JavaScript без проверки типов.


---

# Коротко


```
any

→ любой тип

→ отключает проверки

→ использовать осторожно

→ лучше заменить на unknown
```