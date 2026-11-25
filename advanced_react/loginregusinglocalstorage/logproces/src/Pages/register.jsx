import { useState } from "react"


const register = () => {
   
   const [savedata,setSaveData]=useState()
    const handleChange =(e)=>{
     
    }


  return (
   <>
   
<form onSubmit={su}>
   <input type="text" onChange={handleChange} name="UserName" />
   <input type="text" onChange={handleChange} name="Useremail" />
   <input type="text" onChange={handleChange} name="UserPassword" />
   </form>
   </>
  )
}

export default register
