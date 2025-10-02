import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Service from './components/Service'
import Skill from './components/Skill'
import Project from './components/Project'
import Resume from './components/Resume'
import Contact from './components/Contect'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <About />
      <Service />
      <Skill />
      <Project />
      <Resume />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
