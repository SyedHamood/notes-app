
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from '../pages/home'
import Nav from './comps/Nav'
import Notes from '../pages/notes'
import OneNote from '../pages/one_note'
import NoteForm from '../pages/NoteForm.jsx'
import Login from '../pages/login.jsx'
import Signup from '../pages/signup.jsx'


function App() {
  
  return (
    <>
    <BrowserRouter>
        <Nav/>
        <Routes>
            <Route path='/' element={<Home/>}>
            </Route>
            <Route path='/see-notes' element={<Notes/>}>
            </Route>
            <Route path='/see-notes/:id' element={<OneNote/>}>
            </Route>
            <Route path='/create-notes' element={<NoteForm/>}>
            </Route>
            <Route path='/login' element={<Login/>}>
            </Route>
            <Route path='/signup' element={<Signup/>}>
            </Route>
        </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
