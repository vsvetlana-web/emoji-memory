<script setup lang="ts">
import MemoryCard from "./components/MemoryCard.vue";
import { useMemoryGame } from "./useMemoryGame";

const { themes, activeTheme, cards, moves, won, flip, reset, setTheme } =
  useMemoryGame();
</script>

<template>
  <main class="game">
    <header class="game__header">
      <h1>Запомни эмодзи</h1>
      <p class="game__moves">Ходы: {{ moves }}</p>
    </header>

    <nav class="themes" aria-label="Тема эмодзи">
      <button
        v-for="theme in themes"
        :key="theme.id"
        type="button"
        class="themes__btn"
        :class="{ 'is-active': theme.id === activeTheme.id }"
        @click="setTheme(theme)"
      >
        {{ theme.label }}
      </button>
    </nav>

    <section class="board" aria-label="Игровое поле">
      <MemoryCard
        v-for="card in cards"
        :key="card.id"
        :card="card"
        @flip="flip(card)"
      />
    </section>

    <div v-if="won" class="win" role="alertdialog" aria-labelledby="win-title">
      <div class="win__box">
        <p id="win-title" class="win__text">
          Ты справилась за {{ moves }} ходов!
        </p>
        <button type="button" class="win__btn" @click="reset">
          Играть снова
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.game {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px 16px 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.game__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.game__header h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--fg-strong);
}

.game__moves {
  margin: 0;
  font-size: 0.95rem;
  color: var(--fg-muted);
  font-variant-numeric: tabular-nums;
}

.themes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.themes__btn {
  flex: 1 1 auto;
  padding: 8px 12px;
  border: 1px solid var(--btn-border);
  border-radius: 10px;
  background: var(--btn-bg);
  color: var(--fg);
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s;
}

.themes__btn:hover {
  background: var(--btn-bg-hover);
}

.themes__btn.is-active {
  background: var(--btn-active-bg);
  border-color: var(--btn-active-border);
  color: var(--btn-active-fg);
}

.board {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(8px, 3vw, 14px);
}

.win {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--overlay);
  padding: 20px;
}

.win__box {
  background: var(--bg);
  border: 1px solid var(--btn-border);
  border-radius: 16px;
  padding: 28px 24px;
  text-align: center;
  max-width: 320px;
  width: 100%;
  box-shadow: 0 12px 40px rgba(20, 18, 30, 0.25);
}

.win__text {
  margin: 0 0 20px;
  font-size: 1.15rem;
  color: var(--fg-strong);
}

.win__btn {
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  background: var(--btn-active-bg);
  color: var(--btn-active-fg);
  font: inherit;
  font-size: 0.95rem;
  cursor: pointer;
}

.win__btn:hover {
  filter: brightness(0.95);
}
</style>
