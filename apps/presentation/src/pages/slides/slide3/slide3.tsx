import SlideSection from '../../../components/presentation/SlideSection'
import { slide3Content } from '../../../content/slide3.content'
import './slide3.css'

export default function Slide3() {
  return <SlideSection id="slide3" title="Business Process Design" steps={slide3Content} />
}
