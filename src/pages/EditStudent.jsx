import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Button, Form, Alert } from "react-bootstrap"; // Added Alert
import { useParams, useNavigate } from "react-router-dom";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState({ name: "", course: "", email: "" });
  const [error, setError] = useState(null); // Added error state
  const [loading, setLoading] = useState(true); // Added loading state

  // Helper to clean the ID (for safety)
  const cleanId = String(id).replace('/', ''); 

  useEffect(() => {
    loadStudent();
  }, [id]);

  const loadStudent = async () => {
    setError(null);
    setLoading(true);
    
    // WORKAROUND: Explicit string concatenation to fix the /2/1 bug
    const getUrl = "http://localhost:3000/students/" + cleanId;
    console.log("GET URL being used (Workaround):", getUrl); 

    try {
      const res = await axios.get(getUrl);
      setStudent(res.data);
    } catch (err) {
      console.error("Error loading student:", err.response ? err.response.data : err.message);
      setError("Failed to load student data. Check if student ID " + cleanId + " exists on the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    const putUrl = "http://localhost:3000/students/" + cleanId;
    console.log("PUT URL being used:", putUrl);

    // Prepare data: Include the ID in the body (best practice for PUT)
    const studentDataToSend = { ...student, id: id };
    
    try {
      await axios.put(putUrl, studentDataToSend);

      Swal.fire("Updated!", "Student Updated Successfully!", "success");
      navigate("/");
    } catch (err) {
      console.error("Error updating student:", err.response ? err.response.data : err.message);
      
      // Notify the user of the failure
      Swal.fire("Update Failed", "Failed to update student. Please check your data.", "error");
      
      // Display detailed error below the form
      setError("Update failed (Status " + (err.response ? err.response.status : 'N/A') + "): Check server logs for validation issues.");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Edit Student</h2>
      
      {/* Display error message */}
      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit}>
        {/* ... Form Groups remain the same ... */}
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={student.name} onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Course</Form.Label>
          <Form.Control name="course" value={student.course} onChange={handleChange} required />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" name="email" value={student.email} onChange={handleChange} required />
        </Form.Group>

        <Button type="submit" variant="success">Update</Button>
      </Form>
    </div>
  );
};

export default EditStudent;