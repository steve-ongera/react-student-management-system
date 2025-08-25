import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function StudentsList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get("/students/");
      setStudents(data);
    } catch (error) {
      console.error("Failed to load students:", error);
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;
    
    setDeletingId(id);
    try {
      await api.delete(`/students/${id}/`);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Failed to delete student:", error);
      alert("Failed to delete student. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  useEffect(() => { 
    load(); 
  }, []);

  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "300px",
        flexDirection: "column",
        gap: "1rem"
      }}>
        <div style={{
          width: "40px",
          height: "40px",
          border: "4px solid #f3f3f3",
          borderTop: "4px solid #3498db",
          borderRadius: "50%",
          animation: "spin 1s linear infinite"
        }}></div>
        <p style={{ color: "#555", margin: 0 }}>Loading students...</p>
        <style>
          {`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>
    );
  }

  return (
    <div style={{ padding: "1.5rem" }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "1.5rem" 
      }}>
        <h2 style={{ 
          color: "#2c3e50", 
          margin: 0, 
          fontWeight: 600,
          fontSize: "1.75rem"
        }}>
          Students
        </h2>
        <Link 
          to="/students/new" 
          style={{ 
            textDecoration: "none",
            backgroundColor: "#3498db",
            color: "white",
            padding: "0.6rem 1.2rem",
            borderRadius: "6px",
            fontWeight: 500,
            fontSize: "0.9rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "background-color 0.2s ease"
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#2980b9";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "#3498db";
          }}
        >
          <span>+</span>
          Add New Student
        </Link>
      </div>
      
      {students.length === 0 ? (
        <div style={{ 
          textAlign: "center", 
          padding: "3rem", 
          backgroundColor: "#f8f9fa", 
          borderRadius: "8px",
          border: "1px dashed #ddd"
        }}>
          <p style={{ color: "#6c757d", margin: "0 0 1rem 0", fontSize: "1.1rem" }}>
            No students found in the database.
          </p>
          <Link 
            to="/students/new" 
            style={{ 
              color: "#3498db", 
              textDecoration: "none",
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem"
            }}
          >
            <span>+</span> Create your first student
          </Link>
        </div>
      ) : (
        <div style={{ 
          backgroundColor: "white", 
          borderRadius: "8px", 
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
          border: "1px solid #eaeaea"
        }}>
          <table style={{ 
            width: "100%", 
            borderCollapse: "collapse" 
          }}>
            <thead>
              <tr style={{ 
                backgroundColor: "#f8f9fa",
                borderBottom: "2px solid #eaeaea"
              }}>
                <th style={{ 
                  padding: "1rem", 
                  textAlign: "left", 
                  fontWeight: 600, 
                  color: "#2c3e50",
                  fontSize: "0.9rem"
                }}>
                  Reg No
                </th>
                <th style={{ 
                  padding: "1rem", 
                  textAlign: "left", 
                  fontWeight: 600, 
                  color: "#2c3e50",
                  fontSize: "0.9rem"
                }}>
                  Name
                </th>
                <th style={{ 
                  padding: "1rem", 
                  textAlign: "left", 
                  fontWeight: 600, 
                  color: "#2c3e50",
                  fontSize: "0.9rem"
                }}>
                  Email
                </th>
                <th style={{ 
                  padding: "1rem", 
                  textAlign: "left", 
                  fontWeight: 600, 
                  color: "#2c3e50",
                  fontSize: "0.9rem"
                }}>
                  Department
                </th>
                <th style={{ 
                  padding: "1rem", 
                  textAlign: "right", 
                  fontWeight: 600, 
                  color: "#2c3e50",
                  fontSize: "0.9rem"
                }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} style={{ 
                  borderBottom: "1px solid #f0f0f0",
                  transition: "background-color 0.2s ease",
                  ":hover": {
                    backgroundColor: "#f8f9fa"
                  }
                }}>
                  <td style={{ 
                    padding: "1rem", 
                    color: "#555",
                    fontWeight: 500 
                  }}>
                    {s.reg_no}
                  </td>
                  <td style={{ padding: "1rem" }}>
                    <Link 
                      to={`/students/${s.id}`} 
                      style={{ 
                        color: "#3498db", 
                        textDecoration: "none",
                        fontWeight: 500,
                        ":hover": {
                          textDecoration: "underline"
                        }
                      }}
                    >
                      {s.first_name} {s.last_name}
                    </Link>
                  </td>
                  <td style={{ 
                    padding: "1rem", 
                    color: "#555" 
                  }}>
                    {s.email}
                  </td>
                  <td style={{ 
                    padding: "1rem", 
                    color: "#555" 
                  }}>
                    {s.department}
                  </td>
                  <td style={{ 
                    padding: "1rem", 
                    textAlign: "right" 
                  }}>
                    <Link 
                      to={`/students/${s.id}/edit`} 
                      style={{ 
                        marginRight: "1rem", 
                        color: "#6c757d", 
                        textDecoration: "none",
                        fontSize: "0.9rem",
                        padding: "0.4rem 0.8rem",
                        borderRadius: "4px",
                        border: "1px solid #eaeaea",
                        transition: "all 0.2s ease",
                        ":hover": {
                          backgroundColor: "#f8f9fa",
                          color: "#2c3e50"
                        }
                      }}
                    >
                      Edit
                    </Link>
                    <button 
                      onClick={() => remove(s.id)}
                      disabled={deletingId === s.id}
                      style={{ 
                        backgroundColor: deletingId === s.id ? "#ccc" : "#dc3545", 
                        color: "white", 
                        border: "none",
                        padding: "0.4rem 0.8rem",
                        borderRadius: "4px",
                        cursor: deletingId === s.id ? "not-allowed" : "pointer",
                        fontSize: "0.9rem",
                        transition: "background-color 0.2s ease",
                        ":hover": {
                          backgroundColor: deletingId === s.id ? "#ccc" : "#c82333"
                        }
                      }}
                    >
                      {deletingId === s.id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}