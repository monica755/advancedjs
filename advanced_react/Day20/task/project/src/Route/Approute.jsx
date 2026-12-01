import { Route, Routes } from 'react-router-dom'
import student from '../Pages/student'
import Employeee from '../Pages/Employeee'
import product from '../Pages/product'
import NavBar from '../Component/NavBar'

const Approute = () => {
  return (
    <>
    <NavBar/>
    
    <Routes>
<Route path="/" element={<student/>}/>
<Route path="/employeee" element={<Employeee/>}/>
<Route path="/product" element={<product/>}/>
<Route path="/stopWatch" element={<stopWatch/>}/>






 

    </Routes>
    </>
  )
}

export default Approute