import { useState } from "react"


const Todo = () => {
 const[todo,setTodo]=useState ("")
 const [savedata,setsavedata]=useState([])

const handleChange=(e)=>{
 setTodo(e.target.value)

}


 const handleClick=()=>{
const obj={id:Date.now(),todo}
setsavedata((p)=>[...p,obj])
}

  return (
    <>
<input type="text"  onChange={handleChange} placeholder="Enter the Name" />
<button onClick={handleClick}>click me</button>

<div>
{savedata.map((e,i)=>(
<div key={i}>
  <p>{e.id}</p>
  <p>{e.todo}</p>


</div>

))}







</div>



    </>
  )
}

export default Todo