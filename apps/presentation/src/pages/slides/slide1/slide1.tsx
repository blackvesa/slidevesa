// file-path: apps/presentation/src/pages/slides/slide1/slide1.tsx
import SlideSection from '../../../components/presentation/SlideSection'
import OldFactoryScene from '../../../components/scenes/old-factory/OldFactoryScene'
import { slide1Content } from '../../../content/slide1.content'
import { sceneCopy } from '../../../content/presentation.content'
import './slide1.css'

export default function Slide1() {
  return (
    <SlideSection
      id="slide1"
      title={sceneCopy.slide1.title}
      steps={slide1Content}
      background={<OldFactoryScene />}
      effects={<></>}
    />
  )
}
