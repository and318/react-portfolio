import Navbar from './components/Navbar';
import Welcome from './components/Welcome';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import './App.css';

function App() {
  return (
    <>
      <Navbar />
      <Welcome />
      <Profile />
      <Skills />
      <Education />
      <Experience />
      <Portfolio />
      <Contact />
    </>
  );
}

export default App;
