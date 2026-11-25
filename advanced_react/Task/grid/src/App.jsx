// // import { useState } from "react"

// //import { useState } from "react";


// // const App = () => {
// //  const[Todo,setTodo]=useState("")
// //  const[save,setSave]=useState([])



// //  const handleChange=(e)=>{
// //  setTodo(e.target.value)
// // }


// //   const handleClick=()=>{
// //   const copy=[...save]
// //   copy.push(Todo)
// //   setSave(copy)
// //   setTodo("")
// // }
// // const handleUpdate=(e)={

// // }




// //   return (
// //     <>
// //   <div>
// // <input onChange={handleChange} type="text" placeholder="Enter the Name" value={Todo}  />
// // <button onClick={handleClick} className="bg-blue-300 gap-2">Add</button>
// // <button onClick={handleUpdate} className="bg-green-400 gap-2 ">Update</button>
// // </div>
 
// // {save.map((e,i)=>(
// // <div key={i}>
// // <p>{e}</p>
// // </div>
// // ))}



// // {/* {
// //   save.map((e,i)=>{
// //     <div key={i}>
// //     <p>{e}</p>
// //       </div>
// //   }) */}









// //     </>
// //   )
// // }

// // export default App



// import React,{useState} from "react";
// const App = () => {
//   const[Todo,setTodo]=useState("")
//   const[saveData,setSaveData]=useState([[]])
 
//   const handleChange = (e)=>{
//   setTodo(e.target.value)
 
// }

//  const handleClick =()=>{
//  const obj ={id:Date.now(),Todo}
//  setSaveData((p)=>[...p,obj])
//  }
 
//   return (
//     <>
    
//     <input type="text" onChange={handleChange} placeholder="Enter the name" />
//     <button onClick={handleClick}>Clickme</button>
    
//     <div>
//    {saveData.map((e,i)=>(
//   <div key={i}>
//   <p>{e.id}</p>
//   <p>{e.Todo}</p>

//   </div>
//    ))}




//     </div>
    
//     </>
//   )
// }

// export default App




// import React,{useState} from 'react'

// const App = () => {
//   const [todo,setTodo]=useState("")
//   const [saveData,setSaveData]=useState([])

//  const handleChange =(e)=>{
  
// setTodo(e.target.value)

// }
//  const handleClick =()=>{
  
// const obj ={id:Date.now(),todo}
// setSaveData((p)=>[...p,obj])



//  }


// return (
//     <>
    
//     <input type="text" onChange={handleChange} placeholder=' enter the name' />
    
//     <button onClick={handleClick}>click me</button>
    
//     <div>
//      {saveData.map((e,i)=>(
//      <div key={i}>
//       <p>{i.id}</p>
//       <p>{e.todo}</p>


//      </div>


//      ))}






//     </div>
    
//     </>

//   )
// }

// export default App




////Task-2
// form Handling


import React from 'react'
import { useState } from 'react'

const App = () => {
  const[saveData,setSaveData]=useState[""]


  const handleChange =(e)=>{
    console.log(e.target.value)


  }

const handleClick=()=>{
setSaveData

}

  return (
   <>
   
   <div>

<input type="text" placeholder='Enter the Name' onChange={handleChange} />
<button onClick={handleClick}>Click me</button>

   </div>
   
   
   
   </>
  )
}

export default App

