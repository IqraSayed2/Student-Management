import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import UpdateStudent from "./UpdateStudent";

function Students() {
  const [students, setStudents] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    getStudents();
  }, []);

  const getStudents = () => {
    fetch("http://127.0.0.1:8000/students/")
      .then((response) => response.json())
      .then((data) => setStudents(data))
      .catch((error) => console.log("Error fetching students:", error));
  };

  const deleteStudent = (id) => {
    fetch(`http://127.0.0.1:8000/students/${id}/`, { method: "DELETE" })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete student");
        }
        setStudents((prevStudents) => prevStudents.filter((s) => s.id !== id));
        toast.success("Student deleted successfully!");
      })
      .catch((error) => {
        toast.error("Error deleting student!");
      });
  };

  const searchById = (e) => {
    e.preventDefault();
    const id = e.target.student_id.value;
    fetch(`http://127.0.0.1:8000/students/?id=${id}`)
      .then((response) => response.json())
      .then((data) => {
        setStudents(data);
      })
      .catch((error) => {
        toast.error("Error fetching student");
      });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Student Directory</h2>

      {/* Add Student button aligned right, above table */}
      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-primary"
          onClick={() => (window.location.href = "/addstudent")}
        >
          Add Student
        </button>
      </div>

      <table className="table table-striped table-bordered">
        <thead className="table-dark">
          {/* Search input row - aligns under ID column */}
          <tr>
            <th>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name..."
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                aria-label="Search students"
              />
              <hr />
              <form action="" onSubmit={searchById} className="d-flex">
                <input type="text" name="student_id" />
                <input type="submit" className="btn btn-primary" />
              </form>
            </th>
            <th colSpan={4}></th> {/* Empty cells for alignment */}
          </tr>
          {/* Table column headers */}
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
            <th scope="col">Update</th>
            <th scope="col">Delete</th>
          </tr>
        </thead>
        <tbody>
          {students
            .filter((s) => s.name.toLowerCase().includes(keyword.toLowerCase()))
            .map((s) => (
              <tr key={s.id}>
                <th scope="row">{s.id}</th>
                <td>{s.name}</td>
                <td>{s.age}</td>
                <td>
                  <button
                    className="btn btn-success btn-sm"
                    data-bs-toggle="modal"
                    data-bs-target={`#exampleModal-${s.id}`}
                  >
                    Update
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteStudent(s.id)}
                  >
                    Delete
                  </button>
                </td>
                <UpdateStudent
                  id={s.id}
                  name={s.name}
                  age={s.age}
                  refreshStudents={getStudents}
                />
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;
