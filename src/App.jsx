
import './App.css'
import Navbar from './components/Navbar'
import Perfil from './components/Perfil'
import Productos from './components/Productos'
import Servicios from './components/Servicios'

function App() {
 

  return (
    <div className='padre'>
      <div className='app'>
          <Navbar/>
          <Perfil/>
          <Servicios/>
      <Productos/>
      </div>
    </div>
  )
}

export default App
