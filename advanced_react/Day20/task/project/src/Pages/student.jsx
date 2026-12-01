

// const student = () => {

// const nameRef = useRef("");
//   const emailRef = useRef("");
//   const ageRef = useRef("");
//   const courseRef = useRef("");





//   return (
//    <>
   
// <h1>Student Management</h1>








// <form >
//  <input type="text" placeholder="Enter the Name:" ref={nameRef} />
// <input type="email" placeholder="Enter the Email:" ref={emailRef} />
// <input type="age" placeholder="Enter the Age:" ref={ageRef} />
// <input type="course" placeholder="Enter the Course:" ref={courseRef} />







// </form>



   
   
//    </>
//   )
// }

// export default student










import React, { useState, useEffect, useRef } from "react";

const App = () => {

  const nameRef = useRef();
  const emailRef = useRef();
  const ageRef = useRef();
  const courseRef = useRef();

  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);


  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students"));
    if (data) {
      setStudents(data);
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Clear inputs
  const clearInputs = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = "";

    nameRef.current.focus();
    setEditId(null);
  };

  // Add and Update
  const handleSubmit = () => {

    const obj = {
      id: editId || Date.now(),
      name: nameRef.current.value,
      email: emailRef.current.value,
      age: ageRef.current.value,
      course: courseRef.current.value
    };

    if (!obj.name || !obj.email || !obj.age || !obj.course) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setStudents(students.map((item) =>
        item.id === editId ? obj : item
      ));
    } 
    else {
      setStudents([...students, obj]);
    }

    clearInputs();
  };

  // Edit
  const handleEdit = (item) => {
    nameRef.current.value = item.name;
    emailRef.current.value = item.email;
    ageRef.current.value = item.age;
    courseRef.current.value = item.course;

    setEditId(item.id);
  };

  // Delete
  const handleDelete = (id) => {
    setStudents(students.filter((item) => item.id !== id));
  };

  return (
    <>
      <h2>Student Management System</h2>

      <input ref={nameRef} type="text" placeholder="Enter Name" />
      <br /><br />

      <input ref={emailRef} type="email" placeholder="Enter Email" />
      <br /><br />

      <input ref={ageRef} type="number" placeholder="Enter Age" />
      <br /><br />

      <input ref={courseRef} type="text" placeholder="Enter Course" />
      <br /><br />

      <button onClick={handleSubmit}>
        {editId ? "Update" : "Add Student"}
      </button>

      <button onClick={clearInputs}>Clear</button>

      <h3>Total Students: {students.length}</h3>

      {students.map((item) => (
        <div key={item.id}>
          <h4>{item.name}</h4>
          <p>Email: {item.email}</p>
          <p>Age: {item.age}</p>
          <p>Course: {item.course}</p>

          <button onClick={() => handleEdit(item)}>Edit</button>

          <button onClick={() => handleDelete(item.id)}>Delete</button>

          <hr />
        </div>
      ))}
    </>
  );
};

export default App;
