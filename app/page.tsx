import Navbar from '@/components/navbar/Navbar'
import Hero from '@/components/hero/Hero'
import Stack from '@/components/stack/Stack'
import Introduction from '@/components/introduction/Introduction'
import Bento from '@/components/bento/Bento'
import AiProject from '@/components/aiProjects/AiProject'
import Production from '@/components/production/Production'
import Connect from '@/components/connect/Connect'
import Footer from '@/components/footer/Footer'

const page = () => {
  return (
    <div className="pt-20 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stack />
      <Introduction />
      <AiProject />
      <Production />
      <Bento />
      <Connect />
      <Footer />
    </div>
  )
}

export default page