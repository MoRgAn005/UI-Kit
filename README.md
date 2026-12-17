# UI Kit — каталог товаров

Учебное приложение на React. В каталоге шесть товаров, поиск по названию, пагинация и модальное окно с информацией о товаре. Есть корзина и карта учебных пунктов выдачи.

## Запуск

npm install или npm.cmd install
npm run dev или npm.cmd run dev


## Компоненты и темы

Тема и реализация 

useEffect: Modal.jsx - обработчик Escape; Map.jsx - создание и удаление карты 

Input: Input.jsx - поле поиска

Button: Button.jsx - универсальная кнопка

Form: Form.jsx - форма поиска 

Pagination: Pagination.jsx - переключение страниц

Modal: Modal.jsx - информация о товаре

Route: React Router, страницы каталога, корзины и карты

Map: Метод массива map() для вывода карточек, страниц, корзины и пунктов выдачи

API карт: Leaflet + OpenStreetMap, интерактивные маркеры 

Store: Zustand, общее состояние корзины 

## Структура

- src/components - переиспользуемые компоненты UI Kit.
- src/pages - страницы.
- src/store/cartStore.js - состояние корзины.
- src/products.js - массив товаров.
- src/index.css - стили.
- public/images - локальные изображения товаров.