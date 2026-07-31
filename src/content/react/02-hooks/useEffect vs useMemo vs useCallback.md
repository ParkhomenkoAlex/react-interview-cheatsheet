# useEffect vs useMemo vs useCallback

## Главное отличие

| Hook | Для чего нужен | Что возвращает | Когда выполняется |
|---|---|---|---|
| `useEffect` | Выполнение побочных эффектов | Ничего (`undefined`) | После рендера |
| `useMemo` | Кэширование вычисления | Значение | Во время рендера |
| `useCallback` | Кэширование функции | Функция | Во время рендера |

---

# 1. useEffect

## Что это?

`useEffect` нужен для выполнения **side effects** (побочных эффектов) после рендера компонента.

Примеры:

- запросы к API
- подписки
- таймеры
- изменение DOM
- работа с localStorage
- WebSocket соединения


## Синтаксис

```tsx
useEffect(() => {
  // код после render

  return () => {
    // cleanup
  };
}, [dependencies]);
```


---

# Когда вызывается useEffect?

## Без зависимостей

```tsx
useEffect(() => {
  console.log("render");
});
```

Вызывается после каждого рендера.


---

## Пустой массив зависимостей

```tsx
useEffect(() => {
  console.log("mounted");
}, []);
```

Выполняется один раз после первого render.

Аналог:

```js
componentDidMount()
```


---

## С зависимостями

```tsx
useEffect(() => {
  console.log(userId);
}, [userId]);
```

Запускается каждый раз, когда меняется `userId`.


---

# Cleanup в useEffect

Используется для очистки:

- удаления подписок
- остановки таймеров
- отмены запросов


Пример:

```tsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log("tick");
  }, 1000);

  return () => {
    clearInterval(timer);
  };
}, []);
```


Жизненный цикл:

```
mount
 ↓
useEffect
 ↓
update
 ↓
cleanup
 ↓
useEffect
 ↓
unmount
 ↓
cleanup
```


---

# 2. useMemo

## Что это?

`useMemo` сохраняет результат вычисления между рендерами.


Используется для:

- тяжелых вычислений
- оптимизации производительности
- предотвращения лишних вычислений


## Синтаксис

```tsx
const value = useMemo(() => {
  return calculation();
}, [dependencies]);
```


---

# Пример без useMemo

```tsx
function Component({items}) {

  const filtered = items.filter(item =>
    item.active
  );

  return (
    <List items={filtered}/>
  );
}
```


Каждый render:

```
render
 ↓
filter()
 ↓
render
 ↓
filter()
 ↓
render
 ↓
filter()
```


---

# С useMemo

```tsx
function Component({items}) {

  const filtered = useMemo(() => {
    return items.filter(item =>
      item.active
    );
  }, [items]);

}
```


Теперь:

```
items изменились
        ↓
 recalculation

items прежние
        ↓
 берем cache
```


---

# Важно

`useMemo` НЕ гарантирует постоянное хранение значения.

React может очистить cache.

Использовать его нужно только для оптимизации.


Плохо:

```tsx
const name = useMemo(() => {
  return user.name;
}, [user]);
```


Хорошо:

```tsx
const sortedUsers = useMemo(() => {
  return users.sort(sortFunction);
}, [users]);
```


---

# 3. useCallback

## Что это?

`useCallback` сохраняет ссылку на функцию между рендерами.


Синтаксис:

```tsx
const callback = useCallback(() => {
  doSomething();
}, [dependencies]);
```


---

# Проблема без useCallback


```tsx
function Parent(){

  const handleClick = () => {
    console.log("click");
  };


  return (
    <Child onClick={handleClick}/>
  );
}
```


Каждый render создается новая функция:


```
render 1
handleClick = function A


render 2
handleClick = function B


render 3
handleClick = function C
```


Для React:

```
A !== B
```


Функции разные.


---

# С useCallback


```tsx
function Parent(){

  const handleClick = useCallback(() => {
    console.log("click");
  }, []);


  return (
    <Child onClick={handleClick}/>
  );
}
```


Теперь:


```
render 1
function A


render 2
function A


render 3
function A
```


Ссылка остается прежней.


---

# useCallback + React.memo


Частый случай:


```tsx
const Button = React.memo(({onClick}) => {

  console.log("render");

  return (
    <button onClick={onClick}>
      Click
    </button>
  );
});
```


Родитель:


```tsx
const handleClick = useCallback(() => {
  console.log("click");
}, []);
```


Теперь Button не будет лишний раз перерисовываться.


---

# Главная разница

| | useEffect | useMemo | useCallback |
|-|-|-|-|
| Работает после render | ✅ | ❌ | ❌ |
| Возвращает значение | ❌ | ✅ | ❌ |
| Возвращает функцию | ❌ | ❌ | ✅ |
| Для оптимизации | ❌ | ✅ | ✅ |
| Side effects | ✅ | ❌ | ❌ |
| Выполняется во время render | ❌ | ✅ | ✅ |


---

# useMemo vs useCallback


Они почти одинаковые.


## useMemo

Запоминает результат:


```tsx
const value = useMemo(
  () => calculate(),
  []
);
```


Получаем:


```js
value
```


---

## useCallback

Запоминает функцию:


```tsx
const fn = useCallback(
  () => calculate(),
  []
);
```


Получаем:


```js
function
```


---

Фактически:


```tsx
useCallback(fn, deps)
```

это:


```tsx
useMemo(() => fn, deps)
```


---

# Когда использовать?


## useEffect

Используй когда нужно:

✅ запросить данные

```tsx
useEffect(() => {
 fetch("/users");
}, []);
```


✅ подписаться

```tsx
useEffect(() => {
 socket.connect();
}, []);
```


✅ синхронизировать внешний мир


---

## useMemo

Используй когда:

✅ тяжелое вычисление


```tsx
const result = useMemo(() => {
 return hugeCalculation(data);
}, [data]);
```


✅ нужно сохранить объект/массив


```tsx
const config = useMemo(() => ({
 theme:"dark"
}), []);
```


---

## useCallback

Используй когда:

✅ передаешь функцию ребенку


```tsx
<Child onClick={handleClick}/>
```


✅ функция является dependency другого hook


```tsx
useEffect(() => {

}, [callback]);
```


---

# Типичные ошибки


## Ошибка 1

Использовать useMemo везде


Плохо:

```tsx
const title = useMemo(() => "Hello", []);
```


Зачем?

Создание строки дешевле чем useMemo.


---

## Ошибка 2

Использовать useCallback без React.memo


```tsx
const click = useCallback(() => {

}, []);
```


Если компонент ребенка все равно рендерится:

пользы нет.


---

## Ошибка 3

Игнорировать зависимости


Плохо:

```tsx
useEffect(() => {

 console.log(user);

}, []);
```


Правильно:


```tsx
useEffect(() => {

 console.log(user);

}, [user]);
```


---

# Как запомнить?


## useEffect

"Сделай что-то после render"

```
Render
 ↓
Effect
```


---

## useMemo

"Запомни результат"


```
calculate()
      ↓
    cache
```


---

## useCallback

"Запомни функцию"


```
function()
     ↓
   cache
```


---

# Частый вопрос на собеседовании


## Чем отличается useMemo от useCallback?


Ответ:

> useMemo мемоизирует результат выполнения функции, а useCallback мемоизирует саму функцию.


Пример:

```tsx
useMemo(() => {
 return value;
}, []);
```


возвращает:

```js
value
```


А:


```tsx
useCallback(() => {
 return value;
}, []);
```


возвращает:

```js
function
```


---

# Алгоритм выбора


```
Нужно выполнить действие после render?
            |
            ↓
        useEffect


Нужно сохранить результат вычисления?
            |
            ↓
        useMemo


Нужно сохранить функцию?
            |
            ↓
        useCallback
```


---

# Коротко для интервью


```
useEffect
→ side effects после render


useMemo
→ кеш значения


useCallback
→ кеш функции


useMemo + useCallback
→ оптимизация ререндеров


React.memo
→ кеш компонента
```