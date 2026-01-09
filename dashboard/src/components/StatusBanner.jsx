import { AlertTriangle, CheckCircle } from "lucide-react";

export default function StatusBanner({ status }) {
  const isDanger = status === "DANGER";
  
  const bannerStyle = {
    marginTop: "1rem",
    padding: "1rem",
    borderRadius: "12px",
    border: "2px solid",
    transition: "all 0.5s ease",
    backgroundColor: isDanger ? "rgba(239, 68, 68, 0.2)" : "rgba(16, 185, 129, 0.2)",
    borderColor: isDanger ? "#ef4444" : "#10b981",
    animation: isDanger ? "pulse 2s infinite" : "none"
  };

  const contentStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.75rem"
  };

  const iconStyle = {
    width: "24px",
    height: "24px"
  };

  const textStyle = {
    fontSize: "1.25rem",
    fontWeight: "bold"
  };

  return (
    <div style={bannerStyle}>
      <div style={contentStyle}>
        {isDanger ? (
          <>
            <AlertTriangle style={iconStyle} />
            <span style={textStyle}>DANGER - IMMEDIATE ACTION REQUIRED</span>
            <AlertTriangle style={iconStyle} />
          </>
        ) : (
          <>
            <CheckCircle style={iconStyle} />
            <span style={textStyle}>All Systems Normal</span>
            <CheckCircle style={iconStyle} />
          </>
        )}
      </div>
    </div>
  );
}