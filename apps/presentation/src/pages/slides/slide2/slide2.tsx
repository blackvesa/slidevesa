// file-path: apps/presentation/src/pages/slides/slide2/slide2.tsx
import SlideSection from '../../../components/presentation/SlideSection'
import ModernFactoryScene from '../../../components/scenes/modern-factory/ModernFactoryScene'
import { slide2Content } from '../../../content/slide2.content'
import { sceneCopy } from '../../../content/presentation.content'
import './slide2.css'

export default function Slide2() {
  return (
    <SlideSection
      id="slide2"
      title={sceneCopy.slide2.title}
      steps={slide2Content}
      background={<ModernFactoryScene />}
      effects={<></>}
    />
  )
}