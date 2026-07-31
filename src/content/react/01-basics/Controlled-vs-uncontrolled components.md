## Что такое Controlled Component?

**Controlled Component** — это компонент, у которого значение элемента формы полностью контролируется React через `state`.

То есть React является **единственным источником истины (Single Source of Truth)**.

---

# Пример Controlled Component

```jsx
import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <input
      value={name}
      onChange={(event) => setName(event.target.value)}
    />
  );
}
```

Что происходит?

1. Пользователь вводит текст.
2. Срабатывает `onChange`.
3. Вызывается `setName()`.
4. Обновляется `state`.
5. React перерисовывает компонент.
6. Новое значение снова попадает в `value`.

```text
Input
↓
onChange
↓
setState
↓
React
↓
value
```

---

# Почему называется Controlled?

Потому что React полностью управляет значением поля.

```jsx
<input value={name} />
```

Пользователь не может изменить значение напрямую.

Любое изменение проходит через React.

---

# Что такое Uncontrolled Component?

**Uncontrolled Component** — это компонент, в котором значение хранится самим DOM.

React не управляет значением поля.

Чтобы получить значение, используют `ref`.

---

# Пример Uncontrolled Component

```jsx
import { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  function handleClick() {
    console.log(inputRef.current.value);
  }

  return (
    <>
      <input ref={inputRef} />
      <button onClick={handleClick}>
        Send
      </button>
    </>
  );
}
```

Здесь React не знает, что пользователь вводит в поле.

Значение хранится внутри самого DOM.

---

# Controlled vs Uncontrolled

## Controlled

```jsx
<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
```

Источник данных:

```text
React State
```

---

## Uncontrolled

```jsx
<input ref={inputRef} />
```

Источник данных:

```text
DOM
```

---

# Сравнение

| Controlled | Uncontrolled |
|------------|--------------|
| Значение хранится в State | Значение хранится в DOM |
| Используется `value` | Используется `ref` |
| React контролирует поле | DOM контролирует поле |
| Проще валидировать | Сложнее валидировать |
| Чаще используется | Используется реже |

---

# Когда использовать Controlled?

Когда нужно:

- валидировать форму;
- показывать ошибки;
- очищать поля;
- выполнять поиск во время ввода;
- динамически изменять значение.

---

# Когда использовать Uncontrolled?

Когда:

- форма очень простая;
- значение нужно получить только при отправке;
- интеграция со сторонними библиотеками;
- важна минимизация лишних рендеров.

---

# Самые популярные вопросы на собеседовании

## Что такое Controlled Component?

Ответ:

Компонент, в котором React полностью управляет значением поля через `state`.

---

## Что такое Uncontrolled Component?

Ответ:

Компонент, в котором значение хранится в DOM, а React получает его через `ref`.

---

## В чем разница между Controlled и Uncontrolled?

Ответ:

В Controlled значение хранится в `state`.

В Uncontrolled значение хранится в DOM.

---

## Что чаще используют?

Ответ:

В большинстве React-приложений используют **Controlled Components**, так как они удобнее для управления состоянием формы и валидации.

---

## Зачем нужен `ref` в Uncontrolled Component?

Ответ:

Чтобы получить доступ к DOM-элементу и прочитать его текущее значение.

---

# Что сказать на собеседовании

> Controlled Component — это компонент, в котором React управляет значением элемента формы через `state`. Uncontrolled Component хранит значение в самом DOM, а доступ к нему осуществляется через `ref`. В современных React-приложениях чаще используют Controlled Components, так как они удобнее для управления формами, валидации и синхронизации данных.

---

# Запомнить

- ✅ Controlled = значение хранится в `state`.
- ✅ Uncontrolled = значение хранится в DOM.
- ✅ Controlled использует `value` и `onChange`.
- ✅ Uncontrolled использует `ref`.
- ✅ Controlled проще валидировать и синхронизировать.
- ✅ В большинстве случаев в React используют Controlled Components.