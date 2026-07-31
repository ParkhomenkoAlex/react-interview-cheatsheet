**Functional Component** — это обычная JavaScript-функция, которая возвращает JSX.

Именно функциональные компоненты используются в современных React-приложениях.

---

# Пример

```jsx
function App() {
  return <h1>Hello React</h1>;
}
```

Или с использованием стрелочной функции:

```jsx
const App = () => {
  return <h1>Hello React</h1>;
};
```

Еще короче:

```jsx
const App = () => <h1>Hello React</h1>;
```

Все три варианта полностью эквивалентны.

---

# Как React использует компонент?

Компонент вызывается как обычная функция.

```jsx
function Button() {
  return <button>Click</button>;
}
```

Использование:

```jsx
<Button />
```

React вызывает:

```javascript
Button();
```

После этого получает JSX и отображает его на странице.

---

# Что может возвращать компонент?

Чаще всего — JSX.

```jsx
function App() {
  return <h1>Hello</h1>;
}
```

Также можно вернуть несколько элементов.

```jsx
function App() {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}
```

---

# Props

Компонент может принимать данные через **props**.

```jsx
function User(props) {
  return <h2>{props.name}</h2>;
}
```

Использование:

```jsx
<User name="Alex" />
```

Результат:

```text
Alex
```

---

## Деструктуризация props

Обычно используют деструктуризацию.

```jsx
function User({ name }) {
  return <h2>{name}</h2>;
}
```

---

# Компоненты можно переиспользовать

```jsx
<User name="Alex" />
<User name="John" />
<User name="Kate" />
```

React создаст три независимых компонента.

---

# Состояние (State)

Функциональные компоненты могут хранить состояние с помощью хука `useState`.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return <h1>{count}</h1>;
}
```

При изменении состояния компонент перерендерится.

---

# Побочные эффекты

Для работы с побочными эффектами используется `useEffect`.

Например:

```jsx
import { useEffect } from "react";

function App() {
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  return <h1>Hello</h1>;
}
```

---

# Правила компонентов

- имя компонента начинается с большой буквы;
- компонент должен возвращать JSX или `null`;
- компонент не должен изменять `props`;
- состояние изменяется только через функции (`setState`).

---

# Functional Component vs Class Component

| Functional Component | Class Component |
|----------------------|-----------------|
| Обычная функция | ES6-класс |
| Использует Hooks | Использует `this` и lifecycle-методы |
| Меньше кода | Больше шаблонного кода |
| Используется в современных проектах | Встречается в старых проектах |

---

# Почему сейчас используют Functional Components?

После появления **Hooks** функциональные компоненты получили все возможности классов:

- состояние (`useState`);
- жизненный цикл (`useEffect`);
- контекст (`useContext`);
- оптимизацию (`useMemo`, `useCallback`).

Поэтому сегодня большинство React-приложений пишут именно на Functional Components.

---

# Что сказать на собеседовании

> Functional Component — это обычная JavaScript-функция, которая возвращает JSX. Она может принимать `props`, хранить состояние с помощью `useState`, выполнять побочные эффекты через `useEffect` и сегодня является основным способом написания компонентов в React.

---

# Запомнить

- ✅ Functional Component — обычная JavaScript-функция.
- ✅ Возвращает JSX или `null`.
- ✅ Принимает данные через `props`.
- ✅ Может иметь состояние (`useState`).
- ✅ Может выполнять побочные эффекты (`useEffect`).
- ✅ Имя компонента начинается с большой буквы.
- ✅ В современных React-приложениях используют Functional Components.