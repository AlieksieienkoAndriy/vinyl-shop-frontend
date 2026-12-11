import { API_URL } from '@/shared/config'
import { ApiError } from './ApiError'

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)

  // Заголовок формата нужен только запросам с телом (создание, изменение)
  if (init?.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  let response: Response

  try {
    response = await fetch(`${API_URL}${path}`, { ...init, headers })
  } catch (error) {
    // Отмена запроса — не ошибка сети, отдаём её дальше как есть
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    throw new ApiError(0, 'Не удалось связаться с сервером')
  }

  if (!response.ok) {
    throw new ApiError(response.status, `Ошибка запроса: ${response.status} ${response.statusText}`)
  }

  // Сервер присылает просто данные, и TypeScript не может проверить их форму.
  // Мы доверяем API-контракту; следующая линия защиты — маппер в сущности.
  return (await response.json()) as T
}
