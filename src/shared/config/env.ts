const apiUrl = import.meta.env.VITE_API_URL

if (!apiUrl) {
  throw new Error(
    'Не задана переменная окружения VITE_API_URL. Создайте файл .env.local по образцу .env.example',
  )
}

// Убираем слеш в конце адреса, если он есть, чтобы не получить двойной слеш в запросах
export const API_URL = apiUrl.replace(/\/+$/, '')