## Bookings Project
- **Backend:** NestJS, TypeScript, Node.js
- **Database:** PostgreSQL, Prisma
- **Authentication:** JWT
## 📦 Installation & Setup
Перед запуском проекта необходимо создать файл .env в корневой директории!

Добавьте обязательные переменные(для базы данных)
DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name"
```
# Clone repository
$ git clone https://github.com/ewesih/bookings-api.git

# Install dependencies
$ npm install

# Run database migrations
$ npm run migration:run

# Start development server
$ npm run start:dev
```

##  Database Structure

-- Основные таблицы: User, Events, Bookings


##  API Endpoints

| Method | Endpoint | Description |
|-------|----------|---------|
| POST    | /api/user/register    | Регистрация пользователя    |
| DELETE  | /api/user/delete      | Удаление пользователя    |
| PATCH    | /api/user/update  | Редактирование пользователя    |
| GET  | /api/user/:id | Поиск пользователя по id   |
| POST    | /api/events/create  | Создание события    |
| GET    | /api/events/:id | Поиск события по id    |
| DELETE   | /api/events/delete/:id| Удаление события по id   |
| POST    | /api/bookings/reserve| Создание бронирования   |
| DELETE   | /api/bookings/delete/:id | Удаление бронирования по id   |
| GET   | /api/bookings/event/:id | Поиск всех бронирований на событие |
| POST    | /auth/login | Аутентификация пользователя, получение токена   |
| GET    | /auth/profile | Информация о аутентифицированном пользователе  |


👤 Author
Eleonora

GitHub: @ewesih