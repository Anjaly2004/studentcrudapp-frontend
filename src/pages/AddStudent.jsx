import React, { useState } from "react";
import { TextField, Button, Container, Typography, Card, CardContent } from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";

const AddStudent = () => {
  const [student, setStudent] = useState({
    name: "",
    course: "",
    email: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault(); // stops page reload
    try {
        await axios.post("http://localhost:3000/students", student);

      Swal.fire("Success", "Student Added Successfully!", "success");
      setStudent({ name: "", course: "", email: "" }); // clear form
    } catch (error) {
      Swal.fire("Error", "Failed to add student!", "error");
    }
  };

  return (
    <Container className="mt-4">
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Add Student
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Name"
              name="name"
              value={student.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Course"
              name="course"
              value={student.course}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              label="Email"
              name="email"
              value={student.email}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
            />
            <Button type="submit" variant="contained" color="primary">
              Add
            </Button>
          </form>
        </CardContent>
      </Card>
    </Container>
  );
};

export default AddStudent;
