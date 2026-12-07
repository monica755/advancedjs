import React, { useEffect, useState } from 'react'

const App = () => {
  const [showData,setshowData] =useState([])

const fetchDatas = async() =>{




try{
  const res =await fetch("https://dummyjson.com/products?limit=5")
 
  console.log(res);

 const parseData= await res.json()
  
   let datas = parseData.products
   console.log(parseData);
   

 setshowData(datas)

  }catch (error){
    console.log(error);
    


 }

}

useEffect(()=>{
     fetchDatas()
  
   },[])




  return (
   <>
   <div>
    {showData.map((e,i)=>(
      <div key={e.id}>
        <h2>{e.title}</h2>
        <p>{e.category}</p>
        <p>{e.price}</p>

      </div>

    ))}



   </div>
   </>
  )
}

export default App