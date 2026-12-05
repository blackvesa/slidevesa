import type { ContentStepData } from '../types/content.types'

export const slide4Content: readonly ContentStepData[] = [
  {
    id: 's4-step-1', title: 'Lorem Ipsum — 01',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    bullets: ['Ut enim ad minim veniam.', 'Duis aute irure dolor in reprehenderit.', 'Excepteur sint occaecat cupidatat.'],
    layout: 'text-only', scrollWeight: 1,
  },
  {
    id: 's4-step-2', title: 'Lorem Ipsum — 02',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    bullets: ['Ut enim ad minim veniam.', 'Duis aute irure dolor in reprehenderit.', 'Excepteur sint occaecat cupidatat.'],
    image: '/assets/placeholders/sample.jpg', imageAlt: 'Neutral geometric placeholder',
    layout: 'image-text', scrollWeight: 1,
  },
  {
    id: 's4-step-3', title: 'Lorem Ipsum — 03',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    bullets: ['Ut enim ad minim veniam.', 'Duis aute irure dolor in reprehenderit.', 'Excepteur sint occaecat cupidatat.'],
    layout: 'text-only', scrollWeight: 1,
  },
]
