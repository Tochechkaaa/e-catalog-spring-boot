# Електронний каталог товарів

Веб-додаток для управління електронним каталогом товарів з адміністративною панеллю.

## Технології

### Backend
- Java 17
- Spring Boot 3.2.0
- Spring Data JPA
- Spring Security
- H2 Database (для розробки)
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)

## Структура проекту

```
E-katalog/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/kursach/electronic_catalog_backend/
│   │       │   ├── config/          # Конфігурація (Security, DataInitializer)
│   │       │   ├── controller/      # REST контролери
│   │       │   ├── dto/             # Data Transfer Objects
│   │       │   ├── model/           # JPA Entity моделі
│   │       │   ├── repository/      # Spring Data репозиторії
│   │       │   ├── service/         # Бізнес-логіка
│   │       │   └── ElectronicCatalogBackendApplication.java
│   │       └── resources/
│   │           └── application.properties
│   └── pom.xml
└── frontend/
    ├── css/
    │   └── styles.css
    ├── js/
    │   ├── api.js              # API запити
    │   ├── ui.js               # UI функції
    │   └── app.js              # Головна логіка
    └── index.html
```

## Встановлення та запуск

### Вимоги
- Java 17 або вище
- Maven 3.6+
- Веб-браузер

### Backend

1. Перейдіть в папку backend:
```bash
cd backend
```

2. Зберіть проект:
```bash
mvn clean install
```

3. Запустіть додаток:
```bash
mvn spring-boot:run
```

Backend буде доступний за адресою: `http://localhost:8080`

### Frontend

1. Відкрийте файл `frontend/index.html` у веб-браузері

Або використайте простий HTTP сервер:

```bash
cd frontend
python -m http.server 3000
```

Потім відкрийте `http://localhost:3000` у браузері.

## Використання

### Доступ до системи

**Адміністратор:**
- Логін: `admin`
- Пароль: `admin123`

### Функціонал

#### Для всіх користувачів:
- Перегляд каталогу товарів
- Фільтрація товарів за категоріями
- Перегляд деталей товару

#### Для адміністратора:
- Управління категоріями (створення, редагування, видалення)
- Управління товарами (створення, редагування, видалення)
- Фільтрація товарів за категоріями в адмін панелі
- Пагінація списку товарів

## API Endpoints

### Аутентифікація
- `POST /api/auth/login` - Вхід в систему
- `POST /api/auth/logout` - Вихід з системи
- `GET /api/auth/check` - Перевірка аутентифікації

### Категорії
- `GET /api/categories` - Отримати всі категорії (ієрархічно)
- `GET /api/categories/flat` - Отримати всі категорії (плоский список)
- `GET /api/categories/{id}` - Отримати категорію за ID

### Товари
- `GET /api/products` - Отримати всі товари (з пагінацією)
- `GET /api/products/category/{categoryId}` - Отримати товари за категорією
- `GET /api/products/{id}` - Отримати товар за ID

### Адміністрування (потрібна аутентифікація)
- `POST /api/admin/categories` - Створити категорію
- `PUT /api/admin/categories/{id}` - Оновити категорію
- `DELETE /api/admin/categories/{id}` - Видалити категорію
- `GET /api/admin/products` - Отримати товари для адміна
- `POST /api/admin/products` - Створити товар
- `PUT /api/admin/products/{id}` - Оновити товар
- `DELETE /api/admin/products/{id}` - Видалити товар

## База даних

Проект використовує H2 in-memory базу даних для розробки.

### H2 Console
Доступ до H2 консолі: `http://localhost:8080/h2-console`

Параметри підключення:
- JDBC URL: `jdbc:h2:mem:catalogdb`
- Username: `sa`
- Password: (порожній)

### Початкові дані

При запуску автоматично створюються:
- Адміністратор (admin/admin123)
- Приклади категорій (Електроніка, Одяг та підкатегорії)
- Приклади товарів (смартфони, ноутбуки, одяг)

## Налаштування

### Зміна порту backend
Відредагуйте `backend/src/main/resources/application.properties`:
```properties
server.port=8080
```

### Підключення PostgreSQL
Розкоментуйте відповідні рядки в `application.properties` та налаштуйте параметри підключення.

## Автор

Зарицький Олександр
