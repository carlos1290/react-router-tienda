import viteLogo from '/vite.svg';
import { Routes,Route } from 'react-router-dom';
import Home from './pages/home';
import Sobrenosotros from './pages/sobrenosotros';
import Productos from './pages/Productos';
import Navbar from './componentes/navbar';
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
