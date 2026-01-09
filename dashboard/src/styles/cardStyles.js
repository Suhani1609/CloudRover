export const statusConfig = {
  low: {
    bg: "linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2))",
    border: "rgba(16, 185, 129, 0.5)",
    icon: "#34d399",
    value: "#6ee7b7",
    badge: { bg: "rgba(16, 185, 129, 0.3)", text: "#a7f3d0" }
  },
  medium: {
    bg: "linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(217, 119, 6, 0.2))",
    border: "rgba(245, 158, 11, 0.5)",
    icon: "#fbbf24",
    value: "#fcd34d",
    badge: { bg: "rgba(245, 158, 11, 0.3)", text: "#fde68a" }
  },
  high: {
    bg: "linear-gradient(135deg, rgba(249, 115, 22, 0.2), rgba(234, 88, 12, 0.2))",
    border: "rgba(249, 115, 22, 0.5)",
    icon: "#fb923c",
    value: "#fdba74",
    badge: { bg: "rgba(249, 115, 22, 0.3)", text: "#fed7aa" }
  },
  critical: {
    bg: "linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(220, 38, 38, 0.2))",
    border: "rgba(239, 68, 68, 0.5)",
    icon: "#f87171",
    value: "#fca5a5",
    badge: { bg: "rgba(239, 68, 68, 0.3)", text: "#fecaca" }
  },
  normal: {
    bg: "linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(37, 99, 235, 0.2))",
    border: "rgba(59, 130, 246, 0.5)",
    icon: "#60a5fa",
    value: "#93c5fd",
    badge: { bg: "rgba(59, 130, 246, 0.3)", text: "#bfdbfe" }
  }
};

export const cardStyles = {
  card: {
    padding: "1.5rem",
    borderRadius: "16px",
    border: "2px solid",
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
    cursor: "pointer"
  },
  cardHeader: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "1rem"
  },
  statusBadge: {
    padding: "0.25rem 0.75rem",
    borderRadius: "9999px",
    fontSize: "0.75rem",
    fontWeight: "bold"
  },
  cardTitle: {
    fontSize: "1.125rem",
    fontWeight: "600",
    color: "#cbd5e1",
    margin: "0 0 0.5rem 0"
  },
  cardValueContainer: {
    display: "flex",
    alignItems: "baseline",
    gap: "0.5rem",
    marginBottom: "0.5rem"
  },
  cardValue: {
    fontSize: "2.5rem",
    fontWeight: "bold"
  },
  cardUnit: {
    fontSize: "1.25rem",
    color: "#94a3b8"
  },
  cardDescription: {
    fontSize: "0.875rem",
    color: "#64748b",
    margin: 0
  }
};