import type { SlideDefinition } from '../types/presentation.types'
import Slide1 from '../pages/slides/slide1/slide1'
import Slide2 from '../pages/slides/slide2/slide2'
import Slide3 from '../pages/slides/slide3/slide3'
import Slide4 from '../pages/slides/slide4/slide4'
import Slide5 from '../pages/slides/slide5/slide5'
import Slide6 from '../pages/slides/slide6/slide6'

export const SLIDES = [
  { index: 1, id: 'slide1', path: '/slide1', title: 'Problem Analysis', Component: Slide1 },
  { index: 2, id: 'slide2', path: '/slide2', title: 'Requirement Analysis', Component: Slide2 },
  { index: 3, id: 'slide3', path: '/slide3', title: 'Business Process Design', Component: Slide3 },
  { index: 4, id: 'slide4', path: '/slide4', title: 'Role & Responsibility Analysis', Component: Slide4 },
  { index: 5, id: 'slide5', path: '/slide5', title: 'Exception Handling & Risk Analysis', Component: Slide5 },
  { index: 6, id: 'slide6', path: '/slide6', title: 'Thank You', Component: Slide6 },
] as const satisfies readonly SlideDefinition[]

export const SLIDE_COUNT = SLIDES.length
