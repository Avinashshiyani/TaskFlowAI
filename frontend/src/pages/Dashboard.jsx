import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const Dashboard = () => {
  // states for the dashboard
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [status, setStatus] = useState("todo");
  const [success, setSuccess] = useState("");
  const [editId, setEditId] = useState();

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // for clearing the input fileds
  const clearInputFields = () => {
    setTitle("");
    setDescription("");
  };

  // fetch data function
  const fetchData = async () => {
    try {
      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        "https://taskflowai-58nf.onrender.com/api/tasks/gettasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setData(response.data.data);
      setLoading(false);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch tasks");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      if (!token) {
        navigate("/login");
        return;
      }
      if (title.length === 0) {
        setError("Title is a required Field");
      } else {
        if (editId) {
          await axios.put(
            `https://taskflowai-58nf.onrender.com/api/tasks/${editId}`,
            { title, description, priority, status },
            { headers: { Authorization: `Bearer ${token}` } },
          );
          fetchData();
          clearInputFields();
          setEditId(null);
        } else {
          await axios.post(
            "https://taskflowai-58nf.onrender.com/api/tasks/create",
            { title, description, priority, status },
            { headers: { Authorization: `Bearer ${token}` } },
          );
          await fetchData();
          setSuccess("Task Created Successfully");
          clearInputFields();
        }
      }
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  const handleDelete = async (e) => {
    try {
      await axios.delete(
        `https://taskflowai-58nf.onrender.com/api/tasks/${e}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setData(data.filter((task) => task._id !== e));
    } catch (error) {
      setError(error.response?.data?.message);
    }
  };

  // for handling edit
  const handleEdit = (task) => {
    setEditId(task._id);
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setStatus(task.status);
  };

  // handlelogout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Task Dashboard
      </h2>

      {error && (
        <p
          style={{
            color: "red",
            background: "#ffe6e6",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          {error}
        </p>
      )}

      {success && (
        <p
          style={{
            color: "green",
            background: "#e6ffe6",
            padding: "10px",
            borderRadius: "5px",
          }}
        >
          {success}
        </p>
      )}

      {/* Task List */}
      <div style={{ marginBottom: "30px" }}>
        <h3>Your Tasks</h3>

        {loading ? (
          <p>Loading...</p>
        ) : data.length === 0 ? (
          <p>No tasks found.</p>
        ) : (
          data.map((e) => (
            <div
              key={e._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "15px",
                background: "#fafafa",
                boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
              }}
            >
              <h4 style={{ margin: "0 0 10px" }}>{e.title}</h4>

              <p>
                <strong>Description:</strong>{" "}
                {e.description || "No description"}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                <span
                  style={{
                    color:
                      e.priority === "high"
                        ? "red"
                        : e.priority === "medium"
                        ? "orange"
                        : "green",
                  }}
                >
                  {e.priority}
                </span>
              </p>

              <p>
                <strong>Status:</strong> {e.status}
              </p>
              <button onClick={() => handleDelete(e._id)}>Delete</button>
              <button onClick={() => handleEdit(e)}>Edit</button>
            </div>
          ))
        )}
      </div>

      {/* Form */}
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "20px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
        }}
      >
        <h3>Add New Task</h3>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <input
            type="text"
            placeholder="Enter Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button
            type="submit"
            style={{
              padding: "12px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {editId ? "Edit Task" : "Create Task"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                clearInputFields();
                setPriority("medium");
                setStatus("todo");
              }}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            style={{
              padding: "12px",
              background: "#2563eb",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontSize: "16px",
            }}
            onClick={handleLogout}
          >
            Logout
          </button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
