import viteLogo from '/vite.svg';
import { Routes,Route } from 'react-router-dom';
import Home from './pages/Home';
import Sobrenosotros from './pages/Sobrenosotros';
import Productos from './pages/Productos';
import Navbar from './componentes/Navbar';
function App() {
  return(
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='Sobrenosotros' element={<Sobrenosotros/>}/>
      <Route path='productos' element={<Productos/>}/>
    </Routes>
    </>
  )
}

export default App
