<script setup lang="ts">
import type { Card } from '../useMemoryGame'

defineProps<{ card: Card }>()
defineEmits<{ flip: [] }>()
</script>

<template>
  <button
    class="card"
    :class="{ 'is-flipped': card.flipped || card.matched, 'is-matched': card.matched }"
    :disabled="card.matched"
    type="button"
    :aria-label="card.flipped || card.matched ? card.emoji : 'Закрытая карточка'"
    @click="$emit('flip')"
  >
    <span class="card__inner">
      <span class="card__face card__face--back" aria-hidden="true">?</span>
      <span class="card__face card__face--front">
        {{ card.emoji }}
        <span v-if="card.matched" class="card__check" aria-hidden="true">✓</span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.card {
  appearance: none;
  border: none;
  padding: 0;
  background: transparent;
  aspect-ratio: 1;
  width: 100%;
  cursor: pointer;
  perspective: 700px;
}

.card:disabled {
  cursor: default;
}

.card__inner {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 0.4s ease;
  transform-style: preserve-3d;
}

.card.is-flipped .card__inner {
  transform: rotateY(180deg);
}

.card__face {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  backface-visibility: hidden;
  box-shadow: 0 2px 8px rgba(30, 27, 45, 0.12);
  font-size: clamp(1.6rem, 8vw, 2.6rem);
  user-select: none;
}

.card__face--back {
  background: var(--card-back);
  color: var(--card-back-mark);
  font-weight: 600;
}

.card__face--front {
  background: var(--card-front);
  transform: rotateY(180deg);
}

.card.is-matched .card__face--front {
  background: var(--card-matched);
  box-shadow: 0 0 0 2px var(--card-matched-ring) inset;
}

.card:not(:disabled):hover .card__face--back {
  background: var(--card-back-hover);
}

.card__check {
  position: absolute;
  right: 6px;
  bottom: 4px;
  font-size: 0.85rem;
  color: var(--card-matched-ring);
}
</style>
