# IT Academy

Адаптивный сайт IT Academy на React, Vite и React Router.

## Локальный запуск

Требуется Node.js 20 или новее.

```bash
npm ci
npm run dev
```

Проверить production-сборку локально:

```bash
npm run build
npm run preview
```

## Публикация на GitHub Pages

В репозитории откройте **Settings → Pages** и выберите **GitHub Actions** в разделе **Build and deployment**. Затем отправьте проект в ветку `master`. Workflow `.github/workflows/deploy.yml` соберёт сайт и опубликует его на GitHub Pages.

Workflow автоматически задаёт путь по имени репозитория, включая регистр букв. Для сайта пользователя вида `username.github.io` укажите `/` вместо автоматического пути в шаге `Set Pages base path` файла `.github/workflows/deploy.yml`.

Внутренняя навигация использует hash-маршруты, поэтому страницы можно открывать по ссылкам и обновлять без ошибки 404 на GitHub Pages.
