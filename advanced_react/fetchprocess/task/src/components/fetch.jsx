import React, { useState } from 'react'

const fetch = () => {
const [showData,setshowData]=useState()

 const fetchdatas=async()=>{
 try{
    const data =await fetch("https://dummyjson.com/products")
    const datas =await data.json()

 }
 
catch(error){
   

}}
 







  return (
   <>
   
  {
  showData.map((e)=>(
   <div key={e.id}>
    <p>{e.category}</p>
   </div>
    ))}
    
    
    
  
   
   
   
   
   </>
  )
}

export default fetch