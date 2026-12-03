
import React, { useState, useEffect, useRef } from 'react'

const Student = () => {

  const [students, setStudents] = useState([])
  const [editId, setEditId] = useState(null)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const ageRef = useRef(null)
  const courseRef = useRef(null)

  // Get data from Local Storage
  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("students"))

    if (data) {
      setStudents(data)
    }

  }, [])

  // Save data in Local Storage
  useEffect(() => {

    localStorage.setItem("students", JSON.stringify(students))

  }, [students])


  // Clear Inputs
  const clearInputs = () => {

    nameRef.current.value = ""
    emailRef.current.value = ""
    ageRef.current.value = ""
    courseRef.current.value = ""

    setEditId(null)

    nameRef.current.focus()

  }


  // Add Student
  const handleAdd = () => {

    const name = nameRef.current.value.trim()
    const email = emailRef.current.value.trim()
    const age = ageRef.current.value
    const course = courseRef.current.value.trim()

    if (!name || !email || !age || !course) {
      alert("Please fill all fields")
      return
    }

    const newStudent = {
      id: Date.now(),
      name,
      email,
      age,
      course
    }

    setStudents([...students, newStudent])

    clearInputs()

  }


  // Edit Student
  const handleEdit = (item) => {

    nameRef.current.value = item.name
    emailRef.current.value = item.email
    ageRef.current.value = item.age
    courseRef.current.value = item.course

    setEditId(item.id)

  }


  // Update Student
  const handleUpdate = () => {

    const name = nameRef.current.value.trim()
    const email = emailRef.current.value.trim()
    const age = ageRef.current.value
    const course = courseRef.current.value.trim()

    if (!name || !email || !age || !course) {
      alert("Please fill all fields")
      return
    }

    const updatedData = students.map((item) => {

      if (item.id === editId) {
        return {
          ...item,
          name,
          email,
          age,
          course
        }
      }

      return item

    })

    setStudents(updatedData)

    clearInputs()

  }


  // Delete Student
  const handleDelete = (id) => {

    const filteredData = students.filter((item) => item.id !== id)

    setStudents(filteredData)

  }


  return (
    <>
     
  <div className="flex flex-row items-center gap-4 p-4">

  <div className="flex items-center gap-2">
    <label>Name:</label>
    <input type="text" placeholder="Enter Name"
      className="w-36 p-2 border rounded-lg" />
  </div>

  <div className="flex items-center gap-2">
    <label>Email:</label>
    <input type="email" placeholder="Enter Email"
      className="w-36 p-2 border rounded-lg" />
  </div>

  <div className="flex items-center gap-2">
    <label>Age:</label>
    <input type="number" placeholder="Enter Age"
      className="w-28 p-2 border rounded-lg" />
  </div>

  <div className="flex items-center gap-2">
    <label>Course:</label>
    <input type="text" placeholder="Enter Course"
      className="w-36 p-2 border rounded-lg" />
  </div>

</div>

      {editId === null ? (

        <button onClick={handleAdd}>Add Student</button>

      ) : (

        <button onClick={handleUpdate}>Update Student</button>

      )}

      <button onClick={clearInputs}>Clear</button>


      <h2>Total Students: {students.length}</h2>


      {students.map((item) => (

        <div key={item.id}>

          <h3>{item.name}</h3>

          <p>Email: {item.email}</p>
          <p>Age: {item.age}</p>
          <p>Course: {item.course}</p>

          <button onClick={() => handleEdit(item)}>
            Edit
          </button>

          <button onClick={() => handleDelete(item.id)}>
            Delete
          </button>

          <hr />

        </div>

      ))}

    </>
  )
}

export default Student
