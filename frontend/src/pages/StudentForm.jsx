import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

const empty = {
  reg_no: "", first_name: "", last_name: "",
  email: "", date_of_birth: "", department: ""
};

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const editing = Boolean(id);

  useEffect(() => {
    if (editing) {
      setLoading(true);
      (async () => {
        try {
          const { data } = await api.get(`/students/${id}/`);
          setValues({
            ...data,
            date_of_birth: data.date_of_birth || ""
          });
        } catch (error) {
          console.error("Failed to load student:", error);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [id, editing]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues(v => ({ ...v, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!values.reg_no.trim()) {
      newErrors.reg_no = "Registration number is required";
    }
    
    if (!values.first_name.trim()) {
      newErrors.first_name = "First name is required";
    }
    
    if (!values.last_name.trim()) {
      newErrors.last_name = "Last name is required";
    }
    
    if (!values.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      newErrors.email = "Email address is invalid";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setSubmitting(true);
    try {
      if (editing) {
        await api.put(`/students/${id}/`, values);
      } else {
        await api.post("/students/", values);
      }
      navigate("/students", { 
        state: { message: `Student ${editing ? 'updated' : 'created'} successfully` } 
      });
    } catch (error) {
      console.error("Failed to save student:", error);
      alert(`Failed to ${editing ? 'update' : 'create'} student. Please try again.`);
    } finally {
      setSubmitting(false);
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
        <p style={{ color: "#555", margin: 0 }}>Loading student data...</p>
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
    <div style={{ padding: "1.5rem", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ 
          color: "#2c3e50", 
          margin: "0 0 0.5rem 0", 
          fontWeight: 600,
          fontSize: "1.75rem"
        }}>
          {editing ? "Edit Student" : "Add New Student"}
        </h2>
        <p style={{ color: "#6c757d", margin: 0 }}>
          {editing ? "Update the student information below." : "Fill in the details to create a new student record."}
        </p>
      </div>
      
      <form onSubmit={submit} style={{ 
        backgroundColor: "white", 
        padding: "2rem", 
        borderRadius: "8px", 
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        border: "1px solid #eaeaea"
      }}>
        <div style={{ display: "grid", gap: "1.5rem" }}>
          <div>
            <label style={{ 
              display: "block", 
              marginBottom: "0.5rem", 
              fontWeight: 500,
              color: "#2c3e50"
            }}>
              Registration Number *
            </label>
            <input 
              name="reg_no" 
              placeholder="Enter registration number" 
              value={values.reg_no} 
              onChange={onChange}
              style={{ 
                width: "100%",
                padding: "0.75rem",
                border: errors.reg_no ? "1px solid #dc3545" : "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                transition: "border-color 0.2s ease",
                boxSizing: "border-box"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = errors.reg_no ? "#dc3545" : "#3498db";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = errors.reg_no ? "#dc3545" : "#ddd";
              }}
              required 
            />
            {errors.reg_no && (
              <p style={{ color: "#dc3545", margin: "0.5rem 0 0 0", fontSize: "0.875rem" }}>
                {errors.reg_no}
              </p>
            )}
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: 500,
                color: "#2c3e50"
              }}>
                First Name *
              </label>
              <input 
                name="first_name" 
                placeholder="Enter first name" 
                value={values.first_name} 
                onChange={onChange}
                style={{ 
                  width: "100%",
                  padding: "0.75rem",
                  border: errors.first_name ? "1px solid #dc3545" : "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  transition: "border-color 0.2s ease",
                  boxSizing: "border-box"
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = errors.first_name ? "#dc3545" : "#3498db";
                  e.target.style.outline = "none";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.first_name ? "#dc3545" : "#ddd";
                }}
                required 
              />
              {errors.first_name && (
                <p style={{ color: "#dc3545", margin: "0.5rem 0 0 0", fontSize: "0.875rem" }}>
                  {errors.first_name}
                </p>
              )}
            </div>
            
            <div>
              <label style={{ 
                display: "block", 
                marginBottom: "0.5rem", 
                fontWeight: 500,
                color: "#2c3e50"
              }}>
                Last Name *
              </label>
              <input 
                name="last_name" 
                placeholder="Enter last name" 
                value={values.last_name} 
                onChange={onChange}
                style={{ 
                  width: "100%",
                  padding: "0.75rem",
                  border: errors.last_name ? "1px solid #dc3545" : "1px solid #ddd",
                  borderRadius: "6px",
                  fontSize: "1rem",
                  transition: "border-color 0.2s ease",
                  boxSizing: "border-box"
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = errors.last_name ? "#dc3545" : "#3498db";
                  e.target.style.outline = "none";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = errors.last_name ? "#dc3545" : "#ddd";
                }}
                required 
              />
              {errors.last_name && (
                <p style={{ color: "#dc3545", margin: "0.5rem 0 0 0", fontSize: "0.875rem" }}>
                  {errors.last_name}
                </p>
              )}
            </div>
          </div>
          
          <div>
            <label style={{ 
              display: "block", 
              marginBottom: "0.5rem", 
              fontWeight: 500,
              color: "#2c3e50"
            }}>
              Email Address *
            </label>
            <input 
              name="email" 
              type="email" 
              placeholder="Enter email address" 
              value={values.email} 
              onChange={onChange}
              style={{ 
                width: "100%",
                padding: "0.75rem",
                border: errors.email ? "1px solid #dc3545" : "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                transition: "border-color 0.2s ease",
                boxSizing: "border-box"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = errors.email ? "#dc3545" : "#3498db";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = errors.email ? "#dc3545" : "#ddd";
              }}
              required 
            />
            {errors.email && (
              <p style={{ color: "#dc3545", margin: "0.5rem 0 0 0", fontSize: "0.875rem" }}>
                {errors.email}
              </p>
            )}
          </div>
          
          <div>
            <label style={{ 
              display: "block", 
              marginBottom: "0.5rem", 
              fontWeight: 500,
              color: "#2c3e50"
            }}>
              Date of Birth
            </label>
            <input 
              name="date_of_birth" 
              type="date" 
              value={values.date_of_birth} 
              onChange={onChange}
              style={{ 
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                transition: "border-color 0.2s ease",
                boxSizing: "border-box"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3498db";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ddd";
              }}
            />
          </div>
          
          <div>
            <label style={{ 
              display: "block", 
              marginBottom: "0.5rem", 
              fontWeight: 500,
              color: "#2c3e50"
            }}>
              Department
            </label>
            <input 
              name="department" 
              placeholder="Enter department" 
              value={values.department} 
              onChange={onChange}
              style={{ 
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "1rem",
                transition: "border-color 0.2s ease",
                boxSizing: "border-box"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#3498db";
                e.target.style.outline = "none";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ddd";
              }}
            />
          </div>
        </div>
        
        <div style={{ 
          display: "flex", 
          gap: "0.75rem", 
          marginTop: "2rem",
          justifyContent: "flex-end",
          flexWrap: "wrap"
        }}>
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            disabled={submitting}
            style={{ 
              padding: "0.75rem 1.5rem",
              backgroundColor: "transparent",
              color: "#6c757d",
              border: "1px solid #6c757d",
              borderRadius: "6px",
              fontWeight: 500,
              fontSize: "1rem",
              cursor: submitting ? "not-allowed" : "pointer",
              opacity: submitting ? 0.7 : 1,
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
              if (!submitting) {
                e.target.style.backgroundColor = "#6c757d";
                e.target.style.color = "white";
              }
            }}
            onMouseLeave={(e) => {
              if (!submitting) {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#6c757d";
              }
            }}
          >
            Cancel
          </button>
          
          <button 
            type="submit" 
            disabled={submitting}
            style={{ 
              padding: "0.75rem 1.5rem",
              backgroundColor: submitting ? "#6c757d" : "#3498db",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontWeight: 500,
              fontSize: "1rem",
              cursor: submitting ? "not-allowed" : "pointer",
              transition: "background-color 0.2s ease",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}
            onMouseEnter={(e) => {
              if (!submitting) {
                e.target.style.backgroundColor = "#2980b9";
              }
            }}
            onMouseLeave={(e) => {
              if (!submitting) {
                e.target.style.backgroundColor = "#3498db";
              }
            }}
          >
            {submitting ? (
              <>
                <div style={{
                  width: "16px",
                  height: "16px",
                  border: "2px solid transparent",
                  borderTop: "2px solid white",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite"
                }}></div>
                {editing ? "Updating..." : "Creating..."}
              </>
            ) : (
              editing ? "Update Student" : "Create Student"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}