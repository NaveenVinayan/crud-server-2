import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./CRUD App/Home"
import Create from "./CRUD App/Create"
import React from "react"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/create' element={<Create />}></Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
