import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Video from '@/components/Video'
import Reality from '@/components/Reality'
import NextSteps from '@/components/NextSteps'
import Resources from '@/components/Resources'
import Programs from '@/components/Programs'
import Conversation from '@/components/Conversation'
import About from '@/components/About'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Video />
        <Reality />
        <NextSteps />
        <Resources />
        <Programs />
        <Conversation />
        <About />
      </main>
      <Footer />
    </>
  )
}
