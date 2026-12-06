// file-path: apps/presentation/src/pages/slides/slide5/slide5.tsx
import SlideSection from '../../../components/presentation/SlideSection'
import UnexpectedOfficeScene from '../../../components/scenes/unexpected-office/UnexpectedOfficeScene'
import { slide5Content } from '../../../content/slide5.content'
import './slide5.css'

export default function Slide5() {
  return (
    <SlideSection
      id="slide5"
      title="Exception Handling &amp; Risk Analysis"
      steps={slide5Content}
      background={<UnexpectedOfficeScene />}
      effects={<></>}
    />
  )
}
