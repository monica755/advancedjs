import React, { useState } from 'react'

const Employee= () => {
  const [search, setSearch] = useState ("")
  const[department,setDepartment]  =useState("")
 const  Employees=[ 
  { id: 1, name: "Arun", department: "Python", salary: 30000 },
  { id: 2, name: "Abisheik", department: "N&D", salary: 9000 },
  { id: 3, name: "Beena", department: "DS", salary: 3000 },
  { id: 5, name: "Charlie", department: "IT", salary: 2000 },
  { id: 6, name: "Dhanush", department: "AI", salary: 51000 },
  { id: 9, name: "Monica", department: "CS", salary: 5000 },
  { id: 8, name: "Dhanam", department: "IT", salary: 38060 },
  { id: 7, name: "Bhuvi", department: "DA", salary: 30000 },
  { id: 10, name: "Anbupriya", department: "DS", salary: 35000 }
]
   
///sEARCH & FILTER DEPT & search

     let filteredData = Employees.filter((e, i) =>
    e.name.toLowerCase().includes(search.toLowerCase()) &&
    (department === "" || e.department === department)
  )


    

   

  return (
    <>
    
    
    <input type="text" placeholder='Search' onChange={(e)=>setSearch(e.target.value)}/>
    <select value={department} onChange={(e)=>setDepartment(e.target.value)}>
    <option value="">All Departments</option>
    <option value="IT">IT</option>
    <option value="AI">AI</option>
    <option value="DA">DA</option>
    <option value="DS">DS</option>
    <option value="CS">CS</option>
    </select>

      {filteredData.map((e) => (
        <div key={e.id}>
          <h3><b>{e.name}</b></h3>
          <p><b>Department:{e.department}</b></p>
          <p><b>Salary:{e.salary}</b></p>
          <hr />
        </div>
      ))}






    
    </>
  )
}

export default Employee