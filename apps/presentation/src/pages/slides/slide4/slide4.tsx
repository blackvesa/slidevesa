import SlideSection from '../../../components/presentation/SlideSection'
import { slide4Content } from '../../../content/slide4.content'
import './slide4.css'

export default function Slide4() {
  return <SlideSection id="slide4" title="Role &amp; Responsibility Analysis" steps={slide4Content} />
}
