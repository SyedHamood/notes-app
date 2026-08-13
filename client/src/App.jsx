
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom'
import Home from '../pages/home'
import Nav from './comps/Nav'
import Notes from '../pages/notes'
import OneNote from '../pages/one_note'
import NoteForm from '../pages/NoteForm.jsx'
import Login from '../pages/login.jsx'
import Signup from '../pages/signup.jsx'
import { useUserContext } from './context/useUserContext.jsx'

function App() {
  const {user} = useUserContext();

  return (
    <>
    <BrowserRouter>
        <Nav/>
        <Routes>
            <Route path='/' element={<Home/>}>
            </Route>
            <Route path='/see-notes' element={user?<Notes/>:<Navigate to='/login'/>}>
            </Route>
            <Route path='/see-notes/:id' element={user?<OneNote/>:<Navigate to='/login'/>}>
            </Route>
            <Route path='/create-notes' element={user?<NoteForm/>:<Navigate to='/login'/>}>
            </Route>
            <Route path='/login' element={user?<Navigate to='/see-notes'/>:<Login/>}>
            </Route>
            <Route path='/signup' element={user?<Navigate to='/see-notes'/>:<Signup/>}>
            </Route>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
