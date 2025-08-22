import React, { useState } from "react";
import { toast } from "react-toastify";

function UpdateStudent({ id, name, age, refreshStudents }) {
  const [formData, setFormData] = useState({ name: name, age: age });
  const updateStudent = (id) => {
    fetch(`http://127.0.0.1:8000/students/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to update student");
        }
        toast.success("Student updated successfully!");
        refreshStudents();
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };
  return (
    <div
      className="modal fade"
      id={`exampleModal-${id}`}
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel">
              Update Student
            </h1>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              CLOSE
            </button>
          </div>
          <div className="modal-body">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateStudent(id);
              }}
            >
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
                className="btn btn-success w-100 rounded-3 py-2 fs-5 shadow-sm"
              >
                Submit
              </button>
            </form>
          </div>
          {/* <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div> */}
        </div>
      </div>
    </div>
  );
}

export default UpdateStudent;
