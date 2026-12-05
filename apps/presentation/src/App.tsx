import Homepage from './pages/homepage/homepage'
import ErrorPage from './pages/errorpage/errorpage'
import PresentationShell from './components/presentation/PresentationShell'
import { usePresentationNavigation } from './hooks/usePresentationNavigation'

export default function App() {
  const navigation = usePresentationNavigation()
  const route = navigation.route

  if (route.kind === 'home') return <Homepage onStart={navigation.start} />
  if (route.kind === 'not-found') return <ErrorPage pathname={route.path} onHome={navigation.goHome} />

  return (
    <PresentationShell
      activeSlideIndex={route.slide.index}
      registerSection={navigation.registerSection}
      registry={navigation.registry}
      onGeometryChange={navigation.onGeometryChange}
      isNavigating={navigation.isNavigating}
      reducedMotion={navigation.reducedMotion}
      onPrevious={navigation.previous}
      onNext={navigation.next}
      onHome={navigation.goHome}
    />
  )
}
