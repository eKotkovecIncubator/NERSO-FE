# Frontend

Клиентское приложение социальной сети на Next.js, React и TypeScript. App Router, CSS Modules, Storybook, задел под Feature-Sliced Design (FSD).

Актуально на: 2026-12-27

## Статус проекта

- Каркас и UI kit: маршруты `/`, `/sign-in`, `/sign-up`, `/profile` существуют, но страницы входа, регистрации и профиля пока заглушки.
- `src/shared/ui` — переиспользуемые компоненты со Storybook stories.
- backend/API, авторизация, домен и прикладные сценарии ещё не подключены.
- `src/entities`, `src/features`, `src/widgets`, `src/views` зарезервированы, пусты.

Подробности: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), правила разработки — [`CONTRIBUTING.md`](CONTRIBUTING.md), CI/CD — [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md), правила коммитов/PR — [`docs/RULES.md`](docs/RULES.md).

## Требования

- Node.js 24
- pnpm 12.29.0

## Локальный запуск

```bash
pnpm install
pnpm dev
```

Приложение доступно по адресу <http://localhost:3000>.

Storybook:

```bash
pnpm storybook
```

<http://localhost:6006>.

## Проверки и сборка

```bash
pnpm check          # ESLint, Stylelint, Prettier и TypeScript
pnpm build          # production-сборка Next.js
pnpm start          # запуск production-сборки
pnpm build-storybook
```

Автоисправления:

```bash
pnpm lint:fix
pnpm lint:css:fix
pnpm format
```

## Структура

```text
src/
├── app/       # маршруты App Router, root layout, providers и store
├── shared/    # UI kit, SVG-иконки, design tokens и общие стили
├── views/     # зарезервированный FSD-слой экранов; пока пуст
├── widgets/   # зарезервированный FSD-слой крупных блоков; пока пуст
├── features/  # зарезервированный FSD-слой пользовательских сценариев; пока пуст
└── entities/  # зарезервированный FSD-слой бизнес-сущностей; пока пуст
```

Новые маршруты добавляются в `src/app`. Экранную композицию — в `views`, крупные самостоятельные блоки — в `widgets`, пользовательские действия — в `features`, доменные модели — в `entities`, действительно общие элементы — в `shared`.

Зависимости между FSD-слоями направлены сверху вниз: `app → views → widgets → features → entities → shared`. Не создавайте пустые `ui/model/api/lib` внутри среза заранее — добавляйте только нужные части.

## Важные ограничения

- Server Components по умолчанию; `'use client'` только для интерактивного или browser-only кода.
- Секреты нельзя помещать в клиентский код или переменные `NEXT_PUBLIC_*`.
- Локальные стили через CSS Modules; глобальные стили и design tokens в `src/app/global.css` и `src/shared/styles`.
- `@/*` — alias для `src/*`.
