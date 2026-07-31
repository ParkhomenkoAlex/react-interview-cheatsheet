# Classes (class) + Inheritance + static + private

## Что такое class?

`class` — синтаксический сахар над **prototype**.

```js
class User {
  constructor(name) {
    this.name = name;
  }

  sayHello() {
    console.log(this.name);
  }
}
```

Эквивалентно:

```js
function User(name) {
  this.name = name;
}

User.prototype.sayHello = function () {};
```

---

# constructor

Специальный метод, вызывается при создании объекта через `new`.

```js
class User {
  constructor(name) {
    this.name = name;
  }
}

const user = new User("Alex");
```

---

# Методы класса

```js
class User {
  sayHello() {
    console.log("Hello");
  }
}

const user = new User();

user.sayHello();
```

Методы находятся в

```text
User.prototype
```

---

# Наследование (extends)

```js
class Animal {
  eat() {
    console.log("Eating");
  }
}

class Dog extends Animal {
  bark() {
    console.log("Woof");
  }
}

const dog = new Dog();

dog.eat();
dog.bark();
```

---

# super()

Вызывает конструктор родительского класса.

```js
class Animal {
  constructor(name) {
    this.name = name;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);

    this.breed = breed;
  }
}
```

> В наследнике `super()` нужно вызвать **до использования `this`**.

---

# Переопределение методов

```js
class Animal {
  speak() {
    console.log("...");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Woof");
  }
}
```

---

# super.method()

Вызвать метод родителя.

```js
class Animal {
  speak() {
    console.log("...");
  }
}

class Dog extends Animal {
  speak() {
    super.speak();

    console.log("Woof");
  }
}
```

---

# static

Статические методы принадлежат **классу**, а не объекту.

```js
class MathHelper {
  static sum(a, b) {
    return a + b;
  }
}

MathHelper.sum(2, 3);
```

❌

```js
const helper = new MathHelper();

helper.sum();
```

---

# static свойства

```js
class User {
  static role = "admin";
}

console.log(User.role);
```

---

# private поля (#)

Недоступны извне класса.

```js
class User {
  #password = "123";

  check(password) {
    return this.#password === password;
  }
}
```

❌

```js
const user = new User();

console.log(user.#password);
```

Ошибка.

---

# Геттеры и сеттеры

```js
class User {
  constructor(name) {
    this._name = name;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    this._name = value;
  }
}
```

Использование:

```js
user.name = "Alex";

console.log(user.name);
```

---

# instanceof

Проверяет принадлежность объекта классу.

```js
const user = new User();

console.log(user instanceof User);
```

```
true
```

---

# Частые вопросы

### Где находятся методы класса?

```text
User.prototype
```

---

### Что делает extends?

Создает наследование между классами.

---

### Что делает super()?

Вызывает конструктор родительского класса.

---

### Что делает super.method()?

Вызывает метод родительского класса.

---

### Что такое static?

Методы и свойства принадлежат классу, а не экземпляру.

Вызываются так:

```js
ClassName.method();
```

---

### Что такое private поле?

Поле с `#`, доступно только внутри класса.

---

### Чем class отличается от function?

Практически ничем.

`class` — более удобная запись работы с prototype.

---

# Что сказать на собеседовании

> `class` — это синтаксический сахар над прототипным наследованием JavaScript. Методы класса хранятся в `Class.prototype`. Наследование реализуется через `extends`, конструктор родителя вызывается через `super()`. Статические методы принадлежат самому классу, а private-поля (`#`) доступны только внутри класса.

---

# Запомнить

- ✅ `class` — синтаксический сахар над `prototype`.
- ✅ `constructor()` вызывается при `new`.
- ✅ Методы класса находятся в `Class.prototype`.
- ✅ `extends` — наследование.
- ✅ `super()` — вызов конструктора родителя.
- ✅ `super.method()` — вызов метода родителя.
- ✅ `static` принадлежит классу, а не объекту.
- ✅ `#field` — приватное поле.
- ✅ `instanceof` проверяет принадлежность объекта классу.