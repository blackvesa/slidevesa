import SlideSection from '../../../components/presentation/SlideSection'
import { slide1Content } from '../../../content/slide1.content'
import './slide1.css'

export default function Slide1() {
  return <SlideSection id="slide1" title="Problem Analysis" steps={slide1Content} />
}
