import Header from './components/Header'
import Hero from './components/Hero'
import CuratedArchive from './components/CuratedArchive'
import MaterialPhilosophy from './components/MaterialPhilosophy'
import SpatialAtmospheres from './components/SpatialAtmospheres'
import MaterialSwatches from './components/MaterialSwatches'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CuratedArchive />
        <MaterialPhilosophy />
        <SpatialAtmospheres />
        <MaterialSwatches />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
