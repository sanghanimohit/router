import { useState } from 'react'
import './App.css'
import Contect from './componets/Contect'
import Navbar from './componets/Navbar'
import Project from './componets/Project'

const App =() =>{

  return (
    <>
     <nav>
      <navLink to ="/">Home</navLink> | {""}
      <navLink to="contect">Contect</navLink> | {""}
      <navLink to="project">Project</navLink>
     </nav>

     <Routes>
      <Route path='/' element={<Navbar/>}/>
      <Route path='contect' element={<Contect/>}/>
      <Route path='project' element={<Project/>}/>
     </Routes>
    </>
  )
}

export default App
