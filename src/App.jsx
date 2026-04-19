import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Greeting from './components/Greeting'
import NavBar from './components/Navbar'
import Footer from './components/Footer'
import Card from './components/Card'
import Button from './components/Button'
import Banner from './components/Banner'
import Testimonial from './components/Testimonial'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='app-container'>
        <main style={{ flex: 1, padding: '20px' }}>
          {/* ... previous Navbar and Greeting ... */}
          <NavBar />
          <Greeting />

          {/* ... Card examples ... */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', padding: '20px' }}>
            <Card 
              image="https://placeholder.com" 
              title="Web Design" 
              description="High-quality custom websites built with React and Vite."
              price="499"
            />
            <Card 
              image="https://placeholder.com" 
              title="App Development" 
              description="Mobile-first applications for iOS and Android platforms."
              price="999"
            />
          </div>

          {/* ... Button examples ... */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', padding: '20px' }}>
            {/* Examples of different configurations */}
            <Button variant="primary" size="lg">Large Primary</Button>
            
            <Button variant="outline" onClick={() => alert('Clicked!')}>
              Outline Alert
            </Button>
            
            <Button variant="danger" size="sm">Small Delete</Button>
            
            <Button variant="secondary">Standard Gray</Button>
          </div>

          {/* ... Banner examples ... */}
          <div>
            {/* Example with Background Image */}
            <Banner 
              title="Summer Collection 2024"
              subtitle="Get up to 50% off on all new arrivals."
              image="https://unsplash.com"
              ctaText="Shop Now"
              onCtaClick={() => console.log('Redirecting...')}
            />

            {/* Example with just Background Color */}
            <Banner 
              title="Join Our Newsletter"
              subtitle="Stay updated with the latest tech news."
              bgColor="#2f2f2f"
              ctaText="Subscribe"
            />
          </div>

          {/* ... Testimonial examples ... */}
          <section style={{ padding: '50px', display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Testimonial 
              quote="This platform completely changed how we build apps. The Vite setup is lightning fast!"
              name="Sarah Jenkins"
              role="Senior Developer"
              photo="https://pravatar.cc"
            />
            <Testimonial 
              quote="The best UI components I've used in years. Simple to customize and very lightweight."
              name="Marcus Chen"
              role="Product Designer"
              photo="https://pravatar.cc"
            />
          </section>
          
        </main>
        {/* ... Footer ... */}
        <Footer />
      </div>
    </>
  )
}

export default App
