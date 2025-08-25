import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function StudentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/students/${id}/`);
        setStudent(data);
      } catch (error) {
        console.error("Failed to load student:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Are you sure you want to delete ${student.first_name} ${student.last_name}? This action cannot be undone.`)) return;
    
    setDeleting(true);
    try {
      await api.delete(`/students/${id}/`);
      navigate("/students", { 
        state: { message: `Student ${student.first_name} ${student.last_name} deleted successfully` } 
      });
    } catch (error) {
      console.error("Failed to delete student:", error);
      alert("Failed to delete student. Please try again.");
      setDeleting(false);
    }
  };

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
        <p style={{ color: "#555", margin: 0 }}>Loading student details...</p>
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

  if (!student) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2 style={{ color: "#2c3e50", marginBottom: "1rem" }}>Student Not Found</h2>
        <p style={{ color: "#6c757d", marginBottom: "1.5rem" }}>
          The student you're looking for doesn't exist or may have been removed.
        </p>
        <Link 
          to="/students" 
          style={{ 
            textDecoration: "none",
            backgroundColor: "#3498db",
            color: "white",
            padding: "0.6rem 1.2rem",
            borderRadius: "6px",
            fontWeight: 500,
            display: "inline-block"
          }}
        >
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "1.5rem", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "1.5rem",
        flexWrap: "wrap",
        gap: "1rem"
      }}>
        <h2 style={{ 
          color: "#2c3e50", 
          margin: 0, 
          fontWeight: 600,
          fontSize: "1.75rem"
        }}>
          {student.first_name} {student.last_name}
        </h2>
        
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Link 
            to={`/students/${student.id}/edit`} 
            style={{ 
              textDecoration: "none",
              backgroundColor: "#6c757d",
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
              e.target.style.backgroundColor = "#5a6268";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#6c757d";
            }}
          >
            <i className="fas fa-edit" style={{ fontSize: "0.8rem" }}></i>
            Edit
          </Link>
          
          <button
            onClick={handleDelete}
            disabled={deleting}
            style={{ 
              backgroundColor: deleting ? "#ccc" : "#dc3545", 
              color: "white", 
              border: "none",
              padding: "0.6rem 1.2rem",
              borderRadius: "6px",
              fontWeight: 500,
              fontSize: "0.9rem",
              cursor: deleting ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              transition: "background-color 0.2s ease"
            }}
            onMouseEnter={(e) => {
              if (!deleting) {
                e.target.style.backgroundColor = "#c82333";
              }
            }}
            onMouseLeave={(e) => {
              if (!deleting) {
                e.target.style.backgroundColor = "#dc3545";
              }
            }}
          >
            <i className="fas fa-trash" style={{ fontSize: "0.8rem" }}></i>
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
      
      <div style={{ 
        backgroundColor: "white", 
        borderRadius: "8px", 
        padding: "2rem",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        border: "1px solid #eaeaea"
      }}>
        <h3 style={{ 
          color: "#2c3e50", 
          marginTop: 0, 
          marginBottom: "1.5rem",
          paddingBottom: "0.75rem",
          borderBottom: "1px solid #eaeaea",
          fontWeight: 600
        }}>
          Student Information
        </h3>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem" }}>
          <div>
            <h4 style={{ color: "#6c757d", margin: "0 0 0.5rem 0", fontSize: "0.9rem", fontWeight: 600 }}>
              Registration Number
            </h4>
            <p style={{ color: "#2c3e50", margin: 0, fontSize: "1.1rem", fontWeight: 500 }}>
              {student.reg_no}
            </p>
          </div>
          
          <div>
            <h4 style={{ color: "#6c757d", margin: "0 0 0.5rem 0", fontSize: "0.9rem", fontWeight: 600 }}>
              Email Address
            </h4>
            <p style={{ color: "#2c3e50", margin: 0, fontSize: "1.1rem" }}>
              {student.email || <span style={{ color: "#6c757d", fontStyle: "italic" }}>—</span>}
            </p>
          </div>
          
          <div>
            <h4 style={{ color: "#6c757d", margin: "0 0 0.5rem 0", fontSize: "0.9rem", fontWeight: 600 }}>
              Date of Birth
            </h4>
            <p style={{ color: "#2c3e50", margin: 0, fontSize: "1.1rem" }}>
              {student.date_of_birth || <span style={{ color: "#6c757d", fontStyle: "italic" }}>—</span>}
            </p>
          </div>
          
          <div>
            <h4 style={{ color: "#6c757d", margin: "0 0 0.5rem 0", fontSize: "0.9rem", fontWeight: 600 }}>
              Department
            </h4>
            <p style={{ color: "#2c3e50", margin: 0, fontSize: "1.1rem" }}>
              {student.department || <span style={{ color: "#6c757d", fontStyle: "italic" }}>—</span>}
            </p>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: "1.5rem", display: "flex", justifyContent: "flex-start" }}>
        <Link 
          to="/students" 
          style={{ 
            textDecoration: "none",
            color: "#3498db",
            fontWeight: 500,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem"
          }}
        >
          <i className="fas fa-arrow-left" style={{ fontSize: "0.8rem" }}></i>
          Back to Students List
        </Link>
      </div>
    </div>
  );
}