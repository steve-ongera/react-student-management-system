import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  
  return (
    <nav style={{
      display: "flex", 
      alignItems: "center",
      padding: "0.875rem 1.5rem", 
      borderBottom: "1px solid #eaeaea",
      backgroundColor: "#ffffff",
      boxShadow: "0 2px 10px rgba(0, 0, 0, 0.08)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <Link 
        to="/students" 
        style={{ 
          textDecoration: "none", 
          fontWeight: 700, 
          fontSize: "1.4rem",
          color: "#2c3e50",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem"
        }}
      >
        
        StudentMgr
      </Link>
      
      <div style={{ 
        display: "flex", 
        gap: "1.5rem", 
        alignItems: "center",
        marginLeft: "2rem"
      }}>
        <Link 
          to="/students" 
          style={{ 
            textDecoration: "none", 
            color: location.pathname === "/students" ? "#3498db" : "#555",
            fontWeight: 500,
            fontSize: "0.95rem",
            padding: "0.5rem 0",
            position: "relative",
            transition: "color 0.2s ease"
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#3498db";
          }}
          onMouseLeave={(e) => {
            if (location.pathname !== "/students") {
              e.target.style.color = "#555";
            }
          }}
        >
          Students
          {location.pathname === "/students" && (
            <span style={{
              position: "absolute",
              bottom: "0",
              left: "0",
              width: "100%",
              height: "2px",
              backgroundColor: "#3498db"
            }}></span>
          )}
        </Link>
      </div>
      
      <Link 
        to="/students/new" 
        style={{ 
          marginLeft: "auto", 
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
        Add Student
      </Link>
    </nav>
  );
}