<template>
  <p class="consent-reset">
    <button
      type="button"
      class="consent-reset__button"
      @click="resetConsent"
    >
      Изменить согласие
    </button>
    <span v-if="done" class="consent-reset__status" role="status">
      Выбор сброшен. Страница будет перезагружена — баннер согласия появится снова.
    </span>
  </p>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { clearConsent } from './consent'

const done = ref(false)

function resetConsent() {
  clearConsent()
  done.value = true
  // Перезагрузка гарантирует, что Метрика больше не работает в текущей сессии,
  // а баннер согласия будет показан заново.
  setTimeout(() => {
    window.location.reload()
  }, 400)
}
</script>

<style scoped>
.consent-reset {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin: 16px 0;
}

.consent-reset__button {
  padding: 8px 18px;
  border: 1px solid var(--vp-c-brand-3);
  border-radius: 8px;
  background-color: var(--vp-c-brand-3);
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.consent-reset__button:hover {
  border-color: var(--vp-c-brand-2);
  background-color: var(--vp-c-brand-2);
}

.consent-reset__button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.consent-reset__status {
  font-size: 14px;
  color: var(--vp-c-text-2);
}
</style>