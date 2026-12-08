// file-path: apps/presentation/src/pages/slides/slide4/slide4.tsx
import SlideSection from '../../../components/presentation/SlideSection'
import OfficeTeamScene from '../../../components/scenes/office-team/OfficeTeamScene'
import { slide4Content } from '../../../content/slide4.content'
import { sceneCopy } from '../../../content/presentation.content'
import './slide4.css'

export default function Slide4() {
  return (
    <SlideSection
      id="slide4"
      title={sceneCopy.slide4.title}
      steps={slide4Content}
      background={<OfficeTeamScene />}
      effects={<></>}
    />
  )
}
