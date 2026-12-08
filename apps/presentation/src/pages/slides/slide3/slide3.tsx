// file-path: apps/presentation/src/pages/slides/slide3/slide3.tsx
import SlideSection from '../../../components/presentation/SlideSection'
import LaboratoryScene from '../../../components/scenes/laboratory/LaboratoryScene'
import { slide3Content } from '../../../content/slide3.content'
import { sceneCopy } from '../../../content/presentation.content'
import './slide3.css'

export default function Slide3() {
  return (
    <SlideSection
      id="slide3"
      title={sceneCopy.slide3.title}
      steps={slide3Content}
      background={<LaboratoryScene />}
      effects={<></>}
    />
  )
}
