import { Route, Routes } from 'react-router-dom'
import Student from '../Pages/Student'
import Employeee from '../Pages/Employeee'
import Product from '../Pages/Product'
import NavBar from '../Component/NavBar'

const Approute = () => {
  return (
    <>
    <NavBar/>
    
    <Routes>
<Route path="/" element={<Student/>}/>
<Route path="/employeee" element={<Employeee/>}/>
<Route path="/product" element={<Product/>}/>
<Route path="/stopWatch" element={<stopWatch/>}/>






 

    </Routes>
    </>
  )
}

export default Approute