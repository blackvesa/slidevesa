import SlideSection from '../../../components/presentation/SlideSection'
import { slide2Content } from '../../../content/slide2.content'
import './slide2.css'

export default function Slide2() {
  return <SlideSection id="slide2" title="Requirement Analysis" steps={slide2Content} />
}
