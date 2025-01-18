
import './App.css'
import LogIn from './components/login'
import DashBoard from './components/dashBoard'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LogIn />} />
        <Route path='/dashboard' element={<DashBoard/> } />
      </Routes>
     
    </BrowserRouter>
  )
}

export default App
