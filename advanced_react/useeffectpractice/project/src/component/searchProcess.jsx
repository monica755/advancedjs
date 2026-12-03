import { useState } from "react"


const searchProcess = () => {
 const [showdata,setShowdata]=useState([])
  const fetchDatas=async()=>{
    try{
      const data =await fetch("https://dummyjson.com/products")
      const datas =await data.json()
      console.log(data.products);
      
      console.log(datas);
     
    }
    catch(error){
    console.log(error);
    
  }
  
  }
  return (
    <>
    {
  showdata.map((e,i)=>(
   <div key={e.id}>
    <p>{e.category}</p>


   </div>



    ))}
    
    
    
    </>
  )
}

export default App