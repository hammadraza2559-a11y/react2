import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Background from './Background'
import DomainSearch from './DomainSearch'
import Trusted from './Trusted'
import Choose from './Choose'
import Quality from './Quality'
import Subscribe from './Subscribe'
import Server from './Server'
import Footer from './Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <Background/>
     <DomainSearch/>
     <Trusted/>
     <Choose/>
     <Quality/>
     <Subscribe/>
     <Server/>
     <Footer/>
    </>
  )
}

export default App
