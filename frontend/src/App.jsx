import { Route, Routes } from "react-router"
import { Create } from "./components/Create"
import { Delete } from "./components/Delete"
import { Home } from "./components/Home"
import { Edit } from "./components/Edit"
import Navbar from "./components/navbar/Navbar"

function App() {

  
  return (
    <>
    <Navbar
      content={
        <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/create" element={<Create/>} />
        <Route path="/edit/:id" element={<Edit/>} />
        <Route path="/delete/:id" element={<Delete/>} />
      </Routes>
      }
    />
      
    </>
  )
}

export default App
