import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Pricing from '@/components/Pricing'
import Gallery from '@/components/Gallery'
import DemoForm from '@/components/DemoForm'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Pricing />
      <Gallery />
      <DemoForm />
      <Contact />
    </main>
  )
}
