// import { useState } from "react";
// import { cardStyles, statusConfig } from "../styles/cardStyles";

// export default function MetricCard({ title, value, unit, icon, status, description }) {
//   const [isHovered, setIsHovered] = useState(false);
//   const config = statusConfig[status];

//   const cardStyle = {
//     ...cardStyles.card,
//     background: config.bg,
//     borderColor: config.border,
//     transform: isHovered ? "scale(1.05)" : "scale(1)",
//     boxShadow: isHovered ? "0 20px 60px rgba(0, 0, 0, 0.5)" : "0 10px 30px rgba(0, 0, 0, 0.3)"
//   };

//   const badgeStyle = {
//     ...cardStyles.statusBadge,
//     backgroundColor: config.badge.bg,
//     color: config.badge.text,
//     animation: status === "critical" ? "pulse 2s infinite" : "none"
//   };

//   return (
//     <div 
//       style={cardStyle}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       <div style={cardStyles.cardHeader}>
//         <div style={{ color: config.icon }}>
//           {icon}
//         </div>
//         <div style={badgeStyle}>
//           {status.toUpperCase()}
//         </div>
//       </div>
      
//       <h3 style={cardStyles.cardTitle}>{title}</h3>
//       <div style={cardStyles.cardValueContainer}>
//         <span style={{ ...cardStyles.cardValue, color: config.value }}>
//           {value}
//         </span>
//         {unit && <span style={cardStyles.cardUnit}>{unit}</span>}
//       </div>
//       <p style={cardStyles.cardDescription}>{description}</p>
//     </div>
//   );
// }

 import { useState } from "react";
import { cardStyles, statusConfig } from "../styles/cardStyles";

export default function MetricCard({ title, value, unit, icon, status, description }) {
  const [isHovered, setIsHovered] = useState(false);

  // 🔥 Fallback to "low" if status not found (OFFLINE, warning, etc)
  const config = statusConfig[status] || statusConfig.low;

  const cardStyle = {
    ...cardStyles.card,
    background: config.bg,
    borderColor: config.border,
    transform: isHovered ? "scale(1.05)" : "scale(1)",
    boxShadow: isHovered ? "0 20px 60px rgba(0, 0, 0, 0.5)" : "0 10px 30px rgba(0, 0, 0, 0.3)"
  };

  const badgeStyle = {
    ...cardStyles.statusBadge,
    backgroundColor: config.badge.bg,
    color: config.badge.text,
    animation: status === "critical" ? "pulse 2s infinite" : "none"
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={cardStyles.cardHeader}>
        <div style={{ color: config.icon }}>
          {icon}
        </div>
        <div style={badgeStyle}>
          {status ? status.toUpperCase() : "UNKNOWN"}
        </div>
      </div>

      <h3 style={cardStyles.cardTitle}>{title}</h3>
      <div style={cardStyles.cardValueContainer}>
        <span style={{ ...cardStyles.cardValue, color: config.value }}>
          {value}
        </span>
        {unit && <span style={cardStyles.cardUnit}>{unit}</span>}
      </div>
      <p style={cardStyles.cardDescription}>{description}</p>
    </div>
  );
}
