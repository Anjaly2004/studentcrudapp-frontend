import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button } from "react-bootstrap";
// Import useNavigate if you are using React Router to navigate for Edit
import { useNavigate } from 'react-router-dom'; 

const Home = () => {
  const [students, setStudents] = useState([]);
  // Initialize useNavigate
  const navigate = useNavigate(); 

  // Function to fetch students (Reusable)
  const fetchStudents = async () => {
    try {
     
      const res = await axios.get("http://localhost:3000/students");
      setStudents(res.data); // store in state
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  // Fetch students on page load
  useEffect(() => {
    fetchStudents();
  }, []); 

  // 1. DELETE Handler Function
  const handleDelete = async (id) => {
    // Confirmation dialog before deleting
    if (!window.confirm(`Are you sure you want to delete student with ID: ${id}?`)) {
        return; // Stop if the user cancels
    }
    
    try {
      // Make the DELETE request to the JSON server
      await axios.delete(`http://localhost:3000/students/${id}`);
      
      // Update the state to remove the deleted student immediately (Optimistic UI)
      setStudents(prevStudents => prevStudents.filter(stu => stu.id !== id));
      
      console.log(`Student with ID ${id} deleted successfully.`);

    } catch (error) {
      console.error(`Error deleting student with ID ${id}:`, error);
     
    }
  };

  // 2. EDIT Handler Function
  const handleEdit = (id) => {
    navigate(`/edit/${id}`); 
    
  };


  return (
    <div className="container mt-4">
      <h3>Student List</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length > 0 ? (
            students.map((stu) => (
              <tr key={stu.id}>
                <td>{stu.id}</td>
                <td>{stu.name}</td>
                <td>{stu.course}</td>
                <td>{stu.email}</td>
                <td>
                  {/* **3. ATTACH THE EDIT HANDLER** */}
                  <Button 
                    variant="warning" 
                    size="sm" 
                    className="me-2"
                    onClick={() => handleEdit(stu.id)}
                  >
                    Edit
                  </Button>
                  
                  {/* **4. ATTACH THE DELETE HANDLER** */}
                  <Button 
                    variant="danger" 
                    size="sm"
                    onClick={() => handleDelete(stu.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No students found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default Home;