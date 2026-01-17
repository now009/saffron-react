
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RecoilRoot } from 'recoil'

//Page Comnponent
import MainPage from '@pages/index/index'

function App() {
  return (
    <RecoilRoot>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={ <MainPage /> } />
        </Routes>
      </BrowserRouter>
    </RecoilRoot>
  )
}

export default App
