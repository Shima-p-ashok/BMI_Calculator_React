import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Bmi from './Pages/Bmi'
import Footer from './Components/Footer'

function App() {
  
  return (
    <>
    <Header/>
     <Routes>
      {/* http://localhost:5173/ */}
        <Route path='/' element={<Bmi/>}/>
      
    </Routes>
    <Footer/>
    </>
  )
}

export default App
