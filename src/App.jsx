import MenuSuperior from './components/MenuSuperior.jsx'
import InclusaoLivros from './components/InclusaoLivros.jsx'
import ManutencaoLivros from './components/ManutencaoLivros.jsx'
import ResumoLivros from './components/ResumoLivros.jsx'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <>
      <MenuSuperior />
      
      <Routes>
        <Route path='/' element={<InclusaoLivros />} />
        <Route path='manu' element={<ManutencaoLivros />} />
        <Route path='resumo' element={<ResumoLivros />} />

      </Routes>

    </>
  )
}

export default App
