import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import MyCollection from './pages/MyCollection'

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/"  element={<Home />} />
        <Route path="/pages/MyCollection" element={<MyCollection/>}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
