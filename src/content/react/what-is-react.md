# Что такое React

React — это библиотека для создания пользовательских интерфейсов.

## Пример

```tsx
import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
};

export default Counter;
```

Текст после примера.

Используйте `useState`, когда необходимо хранить состояние.