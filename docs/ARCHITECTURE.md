# Архитектура проекта

Актуально на: 2026-12-27

## Технологический стек

| Область            | Текущее решение                              |
| ------------------ | -------------------------------------------- |
| Framework          | Next.js 16.5.2, App Router                   |
| UI runtime         | React 19.3.1, React DOM 19.3.1               |
| Язык               | TypeScript 5, `strict: true`                 |
| Пакетный менеджер  | pnpm 12.29.0                                 |
| Стили              | CSS Modules, CSS custom properties           |
| UI documentation   | Storybook 11.0.5 на `@storybook/nextjs-vite` |
| Client state       | Redux Toolkit 2.16.0 + React Redux 9.3.1     |
| Server/cache state | TanStack Query 5.108.7                       |
| UI primitives      | `@base-ui/react` 1.9.0                       |

## Фактическое дерево исходников

```text
src/
├── app/
│   ├── layout.tsx       # root layout, metadata, Providers, global.css
│   ├── providers.tsx    # Redux store и QueryClient; devtools только в development
│   ├── store.ts         # фабрика Redux store; пока пустой root reducer
│   ├── hooks.ts         # типизированные Redux hooks
│   ├── page.tsx         # домашняя страница со ссылками на основные маршруты
│   ├── profile/page.tsx
│   ├── sign-in/page.tsx
│   └── sign-up/page.tsx
├── shared/
│   ├── assets/icons/    # SVG-иконки
│   ├── styles/          # font.ts и tokens.css
│   └── ui/              # Button, Checkbox, Icon, Input, SelectBox, Sidebars,
│                        # Tabs, Textarea и PlaceholderPage
├── views/               # пустой зарезервированный слой экранов
├── widgets/             # пустой зарезервированный слой крупных блоков
├── features/            # пустой зарезервированный слой пользовательских действий
└── entities/            # пустой зарезервированный слой доменных сущностей
```

`src/app` использует alias `@/*`, настроенный в `tsconfig.json` как `./src/*`.

## Маршруты

### Целевой роутинг (front-end)

| Path | Description |
| --- | --- |
| `/` | Главная страница (счётчик и 4 поста). Доступна всем (в т.ч. авторизованным пользователям). Отличается наличием сайдбара и кнопками в хедере |
| `/profile` | Редирект на мой профиль (`profile/123`, где 123 — мой id) или, если не авторизован, на `/` |
| `/profile/123` | Страница с постами пользователя, где 123 — id пользователя. Доступна всем, даже неавторизованным. Отличие — наличие сайдбара и кнопок управления постами (если это мой профиль) |
| `/profile/123?postId=456` | Открыто модальное окно с постом, у которого id = 456 |
| `/profile/123?action=create` | Открыта модалка для создания поста. Примечание: если в URL вручную задать оба параметра (например, `/profile/123?postId=456&action=create`), то `action` убрать из URL (на стороне Next.js сервера), чтобы не было открыто двух модалок одновременно |
| `/settings?part={info,devices,subscriptions,payments}` | Табы на странице настроек |
| `/settings` | Редирект на `/settings?part=info` |

### Текущее состояние (заглушки)

| Путь       | Реализация                 | Статус                       |
| ---------- | -------------------------- | ---------------------------- |
| `/`        | `src/app/page.tsx`         | Базовая страница со ссылками |
| `/sign-in` | `src/app/sign-in/page.tsx` | Заглушка                     |
| `/sign-up` | `src/app/sign-up/page.tsx` | Заглушка                     |
| `/profile` | `src/app/profile/page.tsx` | Заглушка                     |

Реальных auth flow, API routes, middleware, domain entities и server actions в текущем исходном коде нет.

## Провайдеры и состояние

`src/app/providers.tsx` создаёт отдельный Redux store и `QueryClient` на экземпляр приложения. Для Query используется `staleTime: 60_000` мс. Redux store пока содержит пустой reducer `Record<string, never>`. React Query Devtools подключаются только при `NODE_ENV === 'development'`.

Не добавляйте предметную логику в `providers.tsx`. Когда появятся API-модули и сценарии, держите их за узкими интерфейсами, а провайдеры оставляйте точкой сборки инфраструктуры.

## FSD-правила

Планируемое направление зависимостей:

```text
app → views → widgets → features → entities → shared
```

Слой должен зависеть только от слоёв ниже. Срез внутри слоя группируется по предметной области, а публичный интерфейс среза экспортируется через `index.ts`, когда внешнему коду действительно нужен доступ.

Не считайте пустые каталоги реализацией FSD. Новый слой или срез добавляется вместе с конкретной задачей, а не как набор заранее созданных пустых `ui/model/api/lib`.

## UI kit

Компоненты `src/shared/ui` обычно имеют реализацию `*.tsx`, локальные стили `*.module.css`, публичный `index.ts` (если нужен внешний импорт) и `*.stories.tsx` со states для Storybook.

Глобальные design tokens находятся в `src/shared/styles/tokens.css`, а `src/app/global.css` импортирует их и задаёт глобальные правила документа. Новые компонентные стили не следует помещать в global CSS.

## Next.js 16 configuration

`next.config.ts` включает `output: 'standalone'`, `cacheComponents: true` и `partialPrefetching: true`. В Next.js 16 Cache Components требует Node.js runtime. Для изменений, затрагивающих кэширование, prerendering или prefetching, сверяйтесь с документацией этой версии в `node_modules/next/dist/docs/`.
