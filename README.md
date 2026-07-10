# Progress

Адаптивный компонент кругового прогресса на чистых HTML, CSS и JavaScript.

Проект выполнен в рамках тестового задания. Компонент позволяет управлять значением прогресса, анимацией и видимостью блока через публичный API.

## Демонстрация

[Открыть демо](https://vremeninet.github.io/test-task-Ozon/)

![Демонстрация работы приложения](./assets/demo.gif)

## Возможности

- отображение прогресса от `0` до `100`;
- начало дуги в положении 12 часов;
- заполнение дуги по часовой стрелке;
- анимированное вращение компонента;
- скрытие компонента;
- адаптация под портретную и альбомную ориентацию;
- управление через публичный JavaScript API;
- поддержка клавиатурной навигации;
- учёт настройки `prefers-reduced-motion`;
- отсутствие сторонних библиотек и фреймворков.

## Технологии

- HTML5
- CSS3
- JavaScript ES Modules
- SVG
- GitHub Pages

## Структура проекта

```text
.
├── assets/
│   └── demo.gif
├── src/
│   ├── app.js
│   └── progress.js
├── index.html
├── styles.css
├── .gitignore
└── README.md
```

## Публичный API

Компонент создаётся на основе HTML-элемента:

```js
import { Progress } from './progress.js'

const element = document.querySelector('#progress')

const progress = new Progress(element, {
  value: 60,
  animated: false,
  hidden: false,
})
```

### `setValue(value)`

Устанавливает значение прогресса.

```js
progress.setValue(75)
```

Значение автоматически ограничивается диапазоном от `0` до `100`.

### `setAnimated(animated)`

Включает или выключает вращение компонента.

```js
progress.setAnimated(true)
```

### `setHidden(hidden)`

Скрывает или отображает компонент.

```js
progress.setHidden(true)
```

### `setState(state)`

Позволяет изменить несколько состояний одновременно.

```js
progress.setState({
  value: 40,
  animated: true,
  hidden: false,
})
```

### Получение состояния

```js
console.log(progress.value)
console.log(progress.animated)
console.log(progress.hidden)
console.log(progress.state)
```

## Как работает прогресс

Прогресс построен на основе двух SVG-окружностей:

* первая окружность используется как фоновый трек;
* вторая отображает текущее значение прогресса.

Размер дуги управляется свойствами:

```css
stroke-dasharray
stroke-dashoffset
```

Длина окружности рассчитывается в JavaScript на основе её радиуса:

```js
const circumference = 2 * Math.PI * radius
```

SVG повёрнут на `-90deg`, поэтому начало дуги располагается сверху.

