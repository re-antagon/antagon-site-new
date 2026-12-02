/**
 * Управление согласием посетителя на обработку персональных данных
 * и условная загрузка Яндекс.Метрики.
 *
 * Принцип: до явного согласия (кнопка «Принять») никакие запросы
 * к mc.yandex.ru не выполняются. Google Analytics на сайте не используется.
 */

export const CONSENT_STORAGE_KEY = 'antagon-consent'
export const METRIKA_COUNTER_ID = 103960154

export type ConsentValue = 'accepted' | 'rejected'

export interface ConsentRecord {
  value: ConsentValue
  /** ISO-8601 отметка времени волеизъявления (доказательство согласия). */
  timestamp: string
}

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined'
}

/** Прочитать сохранённый выбор. null — выбор ещё не сделан / хранилище недоступно. */
export function getConsent(): ConsentRecord | null {
  if (!isBrowser()) return null
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null

    // Основной формат — JSON { value, timestamp }.
    try {
      const parsed = JSON.parse(raw)
      if (parsed && (parsed.value === 'accepted' || parsed.value === 'rejected')) {
        return {
          value: parsed.value,
          timestamp: typeof parsed.timestamp === 'string' ? parsed.timestamp : ''
        }
      }
    } catch {
      // Не JSON — проверим как legacy-строку ниже.
    }

    if (raw === 'accepted' || raw === 'rejected') {
      return { value: raw, timestamp: '' }
    }
    return null
  } catch {
    return null
  }
}

/** Сохранить выбор посетителя вместе с отметкой времени. */
export function setConsent(value: ConsentValue): ConsentRecord | null {
  if (!isBrowser()) return null
  const record: ConsentRecord = {
    value,
    timestamp: new Date().toISOString()
  }
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record))
  } catch {
    // localStorage может быть заблокирован — баннер просто покажется снова.
  }
  return record
}

/** Отозвать / сбросить выбор (используется кнопкой «Изменить согласие»). */
export function clearConsent(): void {
  if (!isBrowser()) return
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY)
  } catch {
    // ignore
  }
}

let metrikaRequested = false

/**
 * Загрузить Яндекс.Метрику. Идемпотентно: повторные вызовы ничего не делают.
 * Вызывать ТОЛЬКО после получения согласия (или при загрузке страницы,
 * если согласие уже было дано ранее).
 */
export function loadMetrika(): void {
  if (!isBrowser()) return
  if (metrikaRequested) return
  metrikaRequested = true

  const w = window as any

  // Очередь вызовов ym до загрузки tag.js.
  w.ym = w.ym || function (...args: unknown[]) {
    ;(w.ym.a = w.ym.a || []).push(args)
  }
  w.ym.l = 1 * (new Date() as any)

  if (!document.querySelector('script[data-antagon-metrika]')) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://mc.yandex.ru/metrika/tag.js?id=${METRIKA_COUNTER_ID}`
    script.setAttribute('data-antagon-metrika', '')
    document.head.appendChild(script)
  }

  w.ym(METRIKA_COUNTER_ID, 'init', {
    ssr: true,
    // webvisor:false — запись действий пользователя отключена
    // (максимум правового риска; включать только с отдельным раскрытием
    // в Политике и тексте согласия).
    webvisor: false,
    clickmap: true,
    accurateTrackBounce: true,
    trackLinks: true
  })
}

/** При загрузке приложения: грузим Метрику только при ранее данном согласии. */
export function initAnalyticsFromConsent(): void {
  if (getConsent()?.value === 'accepted') {
    loadMetrika()
  }
}