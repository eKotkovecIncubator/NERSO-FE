# Сборка и деплой

Актуально на: 2026-12-27

## Docker

`Dockerfile` использует multi-stage сборку на `node:24-alpine`:

1. включает Corepack и активирует pnpm `12.29.0`;
2. устанавливает зависимости через `pnpm install --frozen-lockfile`;
3. собирает приложение командой `pnpm build`;
4. запускает standalone-приложение через `pnpm start` от пользователя `node`.

Production container объявляет порт `3000`. Локально этот же порт используется командой `pnpm dev`.

## Jenkins pipeline

`Jenkinsfile` выполняет checkout, build и push Docker image, удаляет локальный image, подставляет значения в `deployment.yaml` через `preparingDeploy.sh`, затем выполняет `kubectl apply` и ожидает rollout в Kubernetes.

Текущие значения pipeline:

| Параметр               | Значение              |
| ---------------------- | --------------------- |
| `ENV_TYPE`             | `production`          |
| `PORT`                 | `4516`                |
| `NAMESPACE`            | `nerso-party`         |
| `REGISTRY_HOSTNAME`    | `ikashuba`            |
| `PROJECT`              | `nerso-fe`            |
| `DEPLOYMENT_NAME`      | `nerso-fe-deployment` |
| Kubernetes credentials | `prod-kubernetes`     |
| Registry credentials   | `nerso-party`         |

## Kubernetes manifest

`deployment.yaml` — шаблон, а не готовый manifest: в нём есть placeholders `DEPLOYMENT_NAME`, `NAMESPACE`, `PROJECT`, `REGISTRY_HOSTNAME`, `TAG_VERSION` и `PORT_CONTAINER`. Jenkins заменяет их перед `kubectl apply`.

Не коммитьте в шаблон значения конкретного image tag или namespace без отдельной задачи. `preparingDeploy.sh` изменяет файл на месте, поэтому после локального запуска проверьте `git diff` и не включайте сгенерированные подстановки в PR.

## Nginx

`nginx.conf` содержит отдельную конфигурацию для static-hosting на порту `4516`, но текущий `Dockerfile` её не копирует и запускает Next.js через `pnpm start`. Считайте Nginx-конфигурацию неиспользуемой текущим Docker flow, пока pipeline или образ явно не начнут её подключать.

## Проверка изменений

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

После изменений Docker/Jenkins/Kubernetes отдельно проверьте итоговый image, порт приложения и rollout в целевом namespace. Секреты registry и Kubernetes не должны попадать в репозиторий.
