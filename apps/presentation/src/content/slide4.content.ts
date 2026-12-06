// file-path: apps/presentation/src/content/slide4.content.ts
import type { ContentStepData } from '../types/content.types'

export const slide4Content: readonly ContentStepData[] = [
  {
    id: 's4-step-1',
    bullets: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation.',
      'Duis aute irure dolor in reprehenderit in voluptate.',
    ],
    image: '/assets/placeholders/sample.jpg', imageAlt: 'Neutral geometric placeholder, section 1',
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's4-step-2',
    bullets: [
      'Excepteur sint occaecat cupidatat non proident.',
      'Sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur.',
      'Neque porro quisquam est qui dolorem ipsum quia dolor sit amet.',
    ],
    image: '/assets/placeholders/sample.jpg', imageAlt: 'Neutral geometric placeholder, section 2',
    layout: 'text-image', scrollWeight: 1,
  },
]
