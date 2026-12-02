<template>
  <Teleport to="body">
    <Transition name="consent-fade">
      <div
        v-if="visible"
        class="consent-banner"
        role="dialog"
        aria-modal="false"
        aria-labelledby="consent-banner-title"
        aria-describedby="consent-banner-desc"
      >
        <div class="consent-banner__inner">
          <p id="consent-banner-title" class="consent-banner__title">
            Мы используем cookie и аналитику
          </p>
          <p id="consent-banner-desc" class="consent-banner__text">
            Сайт использует Яндекс.Метрику: обрабатываются IP-адрес, cookie и данные
            об использовании сайта в целях аналитики. Подробнее — в
            <a href="/privacy" class="consent-banner__link">Политике обработки персональных данных</a>.
          </p>
          <div class="consent-banner__actions">
            <button
              ref="rejectButton"
              type="button"
              class="consent-banner__button consent-banner__button--reject"
              @click="reject"
            >
              Отклонить
            </button>
            <button
              ref="acceptButton"
              type="button"
              class="consent-banner__button consent-banner__button--accept"
              @click="accept"
            >
              Принять
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { getConsent, loadMetrika, setConsent } from './consent'

const visible = ref(false)
const acceptButton = ref<HTMLButtonElement | null>(null)
const rejectButton = ref<HTMLButtonElement | null>(null)

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && visible.value) {
    // Escape равнозначен явному отказу: ничего не загружаем.
    reject()
  }
}

function close() {
  visible.value = false
  window.removeEventListener('keydown', onKeydown)
}

function accept() {
  setConsent('accepted')
  loadMetrika()
  close()
}

function reject() {
  setConsent('rejected')
  close()
}

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
})

onMounted(() => {
  // Показываем баннер только если выбор ещё не сделан.
  if (getConsent() !== null) return
  visible.value = true
  window.addEventListener('keydown', onKeydown)
  nextTick(() => {
    // Фокус на «Отклонить»: отказ доступен не хуже принятия.
    rejectButton.value?.focus()
  })
})
</script>

<style scoped>
.consent-banner {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  padding: 16px;
  pointer-events: none;
}

.consent-banner__inner {
  pointer-events: auto;
  width: 100%;
  max-width: 720px;
  padding: 20px 22px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-elv);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.24);
  color: var(--vp-c-text-1);
}

.consent-banner__title {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.consent-banner__text {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.consent-banner__link {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.consent-banner__link:hover {
  color: var(--vp-c-brand-2);
}

.consent-banner__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 16px;
}

.consent-banner__button {
  flex: 1 1 auto;
  min-width: 120px;
  padding: 9px 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}

.consent-banner__button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.consent-banner__button--reject {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.consent-banner__button--reject:hover {
  border-color: var(--vp-c-text-2);
}

.consent-banner__button--accept {
  border-color: var(--vp-c-brand-3);
  background-color: var(--vp-c-brand-3);
  color: #ffffff;
}

.consent-banner__button--accept:hover {
  border-color: var(--vp-c-brand-2);
  background-color: var(--vp-c-brand-2);
}

.consent-fade-enter-active,
.consent-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.consent-fade-enter-from,
.consent-fade-leave-to {
  opacity: 0;
  transform: translateY(12px);
}

@media (max-width: 480px) {
  .consent-banner {
    padding: 10px;
  }

  .consent-banner__inner {
    padding: 16px;
  }

  .consent-banner__button {
    flex: 1 1 100%;
  }
}
</style>