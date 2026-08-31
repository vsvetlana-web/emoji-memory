export interface Theme {
  id: string
  label: string
  emojis: string[]
}

export const themes: Theme[] = [
  {
    id: 'food',
    label: 'Еда',
    emojis: ['🍕', '🍔', '🍟', '🌮', '🍩', '🍰', '🍿', '🥐'],
  },
  {
    id: 'animals',
    label: 'Животные',
    emojis: ['🐶', '🐱', '🐼', '🦁', '🐸', '🐧', '🦊', '🐨'],
  },
  {
    id: 'space',
    label: 'Космос',
    emojis: ['🚀', '🌎', '🌙', '⭐️', '☄️', '👽', '🛸', '🪐'],
  },
  {
    id: 'sport',
    label: 'Спорт',
    emojis: ['⚽️', '🏀', '🏈', '⚾️', '🎾', '🏐', '🏓', '🥊'],
  },
]
