import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import FieldList from './pages/FieldList'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<FieldList />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}
