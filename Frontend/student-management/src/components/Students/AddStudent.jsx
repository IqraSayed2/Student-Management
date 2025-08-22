import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddStudent() {
  const [formData, setFormData] = useState({ name: undefined, age: undefined });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const addStudent = (e) => {
    e.preventDefault();
    const requestInfo = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    };
    fetch("http://127.0.0.1:8000/students/", requestInfo)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        toast.success("Student added successfully!");
        // Optionally, reset form or handle data here
      })
      .catch((error) => {
        toast.error("Failed to add student!");
      });
  };

  return (
    <div>
      <ToastContainer />
      <div
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#fafbfc",
        }}
      >
        <div
          className="bg-white shadow rounded-4 p-5"
          style={{ width: "360px" }}
        >
          <h3 className="mb-4 text-center fw-bold" style={{ color: "#0052cc" }}>
            Add Student
          </h3>
          <form onSubmit={addStudent}>
            <div className="form-group mb-4">
              <label htmlFor="inputName" className="mb-2 fw-medium">
                Name
              </label>
              <input
                type="text"
                className="form-control rounded-3 border-primary"
                id="inputName"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name"
                required
                style={{
                  padding: "12px",
                  borderWidth: "2px",
                  fontSize: "1rem",
                  boxShadow: "none",
                }}
              />
            </div>
            <div className="form-group mb-4">
              <label htmlFor="inputAge" className="mb-2 fw-medium">
                Age
              </label>
              <input
                type="number"
                className="form-control rounded-3 border-primary"
                id="inputAge"
                name="age"
                value={formData.age}
                onChange={handleChange}
                placeholder="Enter age"
                required
                style={{
                  padding: "12px",
                  borderWidth: "2px",
                  fontSize: "1rem",
                  boxShadow: "none",
                }}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100 rounded-3 py-2 fs-5 shadow-sm"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddStudent;
