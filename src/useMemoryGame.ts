import { computed, ref } from 'vue'
import { themes, type Theme } from './themes'

export interface Card {
  /** Позиция в раскладке (уникальна для каждой карточки). */
  id: number
  /** Эмодзи; совпадает у карточек одной пары. */
  emoji: string
  flipped: boolean
  matched: boolean
}

const MISMATCH_DELAY = 1000

/** Перемешивание массива на месте (Fisher-Yates). */
function shuffle<T>(items: T[]): T[] {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function buildDeck(theme: Theme): Card[] {
  const pairs = theme.emojis.flatMap((emoji) => [emoji, emoji])
  return shuffle(pairs).map((emoji, id) => ({
    id,
    emoji,
    flipped: false,
    matched: false,
  }))
}

export function useMemoryGame() {
  const activeTheme = ref<Theme>(themes[0])
  const cards = ref<Card[]>(buildDeck(activeTheme.value))
  const moves = ref(0)
  /** Карточки, ожидающие проверки на совпадение (не больше двух). */
  const picked = ref<Card[]>([])
  /** Блокировка кликов на время анимации возврата несовпавшей пары. */
  const locked = ref(false)

  const won = computed(
    () => cards.value.length > 0 && cards.value.every((card) => card.matched),
  )

  function reset() {
    cards.value = buildDeck(activeTheme.value)
    moves.value = 0
    picked.value = []
    locked.value = false
  }

  function setTheme(theme: Theme) {
    if (theme.id === activeTheme.value.id) return
    activeTheme.value = theme
    reset()
  }

  function resolvePair() {
    const [first, second] = picked.value
    if (first.emoji === second.emoji) {
      first.matched = true
      second.matched = true
      picked.value = []
      return
    }

    locked.value = true
    setTimeout(() => {
      first.flipped = false
      second.flipped = false
      picked.value = []
      locked.value = false
    }, MISMATCH_DELAY)
  }

  function flip(card: Card) {
    if (locked.value || card.flipped || card.matched) return
    if (picked.value.length === 2) return

    card.flipped = true
    picked.value.push(card)

    if (picked.value.length === 2) {
      moves.value++
      resolvePair()
    }
  }

  return {
    themes,
    activeTheme,
    cards,
    moves,
    won,
    flip,
    reset,
    setTheme,
  }
}
