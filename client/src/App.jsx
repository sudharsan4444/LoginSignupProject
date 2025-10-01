
// import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Login from './comp/Login';
import Mmain from './comp/Mmain';
import Signup from './comp/Signup'
import 'bootstrap/dist/css/bootstrap.min.css';

function PrivateRoute({children}){
  const token = localStorage.getItem('token');
  return token?children:< Navigate to = '/login' />
}

function App() {
  return (
    <>
    <BrowserRouter>

    <Routes>
      <Route path='/login' element={<Login />}/>
      <Route path='/signup' element={<Signup />}/>
      <Route path='/' element={<PrivateRoute>
        <Mmain />
      </PrivateRoute>}/>
      <Route path='*' element={ <Navigate to = '/' replace /> }></Route>
      
    </Routes>
    </BrowserRouter>


    </>
  )
}

export default App
