Жизненный цикл — это этапы существования компонента.

```text
Mount
↓
Update
↓
Unmount
```

---
# Mount

Компонент появился на странице.

```jsx
useEffect(() => {
  console.log("Mounted");
}, []);
```

---

# Update

Компонент обновился.

Причины:

- изменился state;
- изменились props;
- изменился context.

```jsx
useEffect(() => {
  console.log("Updated");
}, [count]);
```

---

# Unmount

Компонент удаляется.

```jsx
useEffect(() => {
  return () => {
    console.log("Unmount");
  };
}, []);
```

---

# Очистка

Перед удалением компонента React вызывает функцию очистки.

Например:

```jsx
return () => {
  clearInterval(id);
};
```

---

# Схема

```text
Mount
↓
Render
↓
useEffect
↓
Update
↓
Cleanup
↓
useEffect
↓
Unmount
↓
Cleanup
```

---

# Самые популярные вопросы

## Какие этапы жизненного цикла?

- Mount
- Update
- Unmount

---

## Когда вызывается Cleanup?

Перед новым запуском эффекта и перед удалением компонента.

---

# Что сказать на собеседовании

> В функциональных компонентах жизненный цикл реализуется через useEffect. Компонент проходит стадии Mount, Update и Unmount.

---

# Запомнить

- ✅ Mount — создание.
- ✅ Update — обновление.
- ✅ Unmount — удаление.
- ✅ Cleanup предотвращает утечки памяти.