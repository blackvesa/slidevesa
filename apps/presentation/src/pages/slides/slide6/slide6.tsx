// file-path: apps/presentation/src/pages/slides/slide6/slide6.tsx
import SlideSection from '../../../components/presentation/SlideSection'
import CelebrationScene from '../../../components/scenes/celebration/CelebrationScene'
import { slide6Content } from '../../../content/slide6.content'
import { sceneCopy } from '../../../content/presentation.content'
import './slide6.css'

export default function Slide6() {
  return (
    <SlideSection
      id="slide6"
      title={sceneCopy.slide6.title}
      steps={slide6Content}
      background={<CelebrationScene />}
      effects={<></>}
    />
  )
}
