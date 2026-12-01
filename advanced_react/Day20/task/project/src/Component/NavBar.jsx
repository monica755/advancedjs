import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
   <>
   <div className="bg-blue-300  p-4 flex gap-1   justify-between items-center" >
    <div>
     logo
    </div>
   <div className=' flex justify-center gap-7'>
    
   <Link to="/">student</Link>
   <Link to="/employeee">Employeee</Link>
   <Link to="/product">product</Link>
   <Link to="/stopWatch">stopWatch</Link>
   

   </div>

</div>
   
   
   </>
  )
}

export default NavBar