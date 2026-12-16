import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import DetailView from './pages/DetailView'
import NotFound from './pages/NotFound'
import MyCollection from './pages/MyCollection'
import Header from './pages/Header'

function App() {


  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detaljer/:id" element={<DetailView />} />
        <Route path="/min-samling" element={<MyCollection/>}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
