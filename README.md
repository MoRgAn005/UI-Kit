# UI Kit — магазин техники

Учебное приложение на React и Vite. В каталоге отображаются товары из REST API DummyJSON, есть поиск, пагинация, модальные окна, переключение языка и корзина. Отдельная страница демонстрирует карту с пунктами выдачи и поиск адреса через HTTP Геокодер Яндекса.

## Запуск

```bash
npm install
npm run dev
```

В PowerShell, если запуск `npm.ps1` запрещён, используй `npm.cmd install` и `npm.cmd run dev`.

### Подключение Яндекс Карт

1. Получи ключ в [Кабинете разработчика Яндекса](https://developer.tech.yandex.ru/) для JavaScript API и доступ к HTTP Геокодеру (при необходимости отдельный ключ).
2. Создай в корне проекта файл `.env.local`, скопируй туда содержимое `.env.example`.
3. Укажи ключи:

```dotenv
VITE_YANDEX_MAPS_KEY=твой_ключ_для_карты
VITE_YANDEX_GEOCODER_KEY=твой_ключ_для_геокодера
```

Если один ключ разрешает оба API, вторую строку можно оставить пустой. Настрой ограничения ключа для своего сайта (для разработки — localhost). Ключи VITE доступны клиентскому JavaScript: ограничения на стороне сервиса важны. Не публикуй `.env.local` в GitHub. После изменения файла перезапусти Vite.

Без ключа приложение запускается, карта показывает явно обозначенный резервный вариант OpenStreetMap. HTTP Геокодер Яндекса без действующего ключа не выполняется.

## Стек

- React, Vite, JavaScript, CSS.
- React Router DOM — маршруты.
- Zustand — корзина и выбранная точка карты.
- i18next + react-i18next — локализация RU / EN.
- lucide-react — иконки.
- Fetch API + useEffect + AbortController — работа с REST API.
- Яндекс Карты JavaScript API 2.1 + HTTP Геокодер Яндекса.
- Leaflet + OpenStreetMap — запасная карта без ключа.

## Архитектура FSD

```
src/
├── app/         # Запуск, App, роутер, общие стили
├── pages/       # Каталог, корзина, пункты выдачи
├── widgets/     # Шапка и карта
├── features/    # Поиск товара, корзина, язык, поиск адреса
├── entities/    # Товар, корзина, точки выдачи и хранилища
└── shared/      # UI Kit, API-клиент, конфигурация, переводы
```

Слои используют нижние слои через публичные файлы index.js; общие компоненты не зависят от страниц и бизнес-логики.

## Компоненты и темы

| Тема | Реализация |
| --- | --- |
| Input | `shared/ui/Input.jsx`: label, icon, error |
| Button | `shared/ui/Button.jsx`: icon, loading, disabled |
| Form | `shared/ui/Form.jsx`: обработка submit |
| Pagination | `shared/ui/Pagination.jsx`: номера и стрелки |
| Modal | `shared/ui/Modal.jsx`: React Portal, закрытие крестиком, Escape и кликом вне окна |
| Route | `app/router/AppRoutes.jsx`: каталог /, корзина /cart, карта /map |
| map() | Вывод карточек, страниц, товаров корзины и пунктов выдачи |
| Store | `entities/cart/model/cartStore.js`, `entities/location/model/locationStore.js`: Zustand |
| i18n | `shared/config/i18n.js`, `shared/locales/`: RU/EN, локализованные товары и интерфейс, выбор сохраняется |
| Icon | lucide-react в Button, Input, Modal, Header, Pagination |
| useEffect + fetch | `entities/product/model/useProducts.js`: GET каталога, загрузка, обработка ошибки, отмена запроса |
| useEffect + fetch | `features/address-search/model/useGeocoder.js`: GET координат адреса, отмена запроса, запись результата в Zustand |
| Яндекс Карты | `widgets/pickup-map/ui/YandexMap.jsx` и `shared/api/yandexMaps.js`: реальный JavaScript API с ключом, создание маркеров и очистка карты |
| Геокодер | `features/address-search/api/geocoderApi.js`: HTTP API Яндекса, преобразование адреса в координаты |

Товары и цены загружаются из [DummyJSON](https://dummyjson.com/docs/products), цены в USD. Русские переводы и локальные фотографии подготовлены для текущих 14 товаров. При недоступности API используется сохранённая копия, это отмечается в интерфейсе. Пункты выдачи условные; реальные заказы и оплата не используются. Корзина хранится в памяти приложения.

Документация: [Яндекс Карты JavaScript API 2.1](https://yandex.ru/dev/jsapi-v2-1/doc/ru/), [HTTP Геокодер](https://yandex.ru/maps-api/docs/geocoder-api/quickstart.html).
