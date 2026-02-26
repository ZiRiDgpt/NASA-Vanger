# NASA Space Agency

Сайт «Космическое агентство» — главная страница с галереей фотографий.

## Требования

- Python 3.12
- MySQL 8.0
- Git

## Запуск

### 1. Клонировать репозиторий

```bash
git clone https://github.com/ZiRiDgpt/NASA-Vanger.git
cd NASA-Vanger
```

### 2. Создать виртуальное окружение

```bash
python -m venv venv
venv\Scripts\activate
```

Windows (PowerShell):
```powershell
.\venv\Scripts\Activate.ps1
```

Linux / macOS:
```bash
source venv/bin/activate
```

### 3. Установить зависимости

```bash
pip install -r req.pip
```

### 4. Создать базу данных MySQL

В MySQL выполните:

```sql
CREATE DATABASE nasa_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. Настроить переменные окружения

Скопируйте `.env.example` в `.env`:

```bash
copy .env.example .env
```

Откройте `.env` и укажите пароль от MySQL:

```
DJANGO_DB_PASSWORD=ваш_пароль_mysql
```

При необходимости измените `DJANGO_DB_USER`, `DJANGO_DB_HOST` и другие параметры.

### 6. Применить миграции

```bash
python manage.py migrate
```

### 7. Создать учётную запись администратора

```bash
python manage.py createsuperuser
```

Укажите логин, email (можно оставить пустым) и пароль.

### 8. Запустить сервер

```bash
python manage.py runserver
```

### 9. Открыть в браузере

- **Сайт:** http://127.0.0.1:8000/
- **Админка:** http://127.0.0.1:8000/admin/

