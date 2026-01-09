export const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #020617 0%, #0f172a 50%, #020617 100%)",
    color: "white",
    padding: "2rem",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  },
  header: {
    maxWidth: "1280px",
    margin: "0 auto 2rem auto"
  },
  headerTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "1rem",
    flexWrap: "wrap",
    gap: "1rem"
  },
  title: {
    fontSize: "3rem",
    fontWeight: "bold",
    background: "linear-gradient(90deg, #f97316, #ef4444, #ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: 0
  },
  headerInfo: {
    textAlign: "right"
  },
  robotId: {
    fontSize: "0.875rem",
    color: "#94a3b8"
  },
  lastUpdate: {
    fontSize: "0.75rem",
    color: "#64748b"
  },
  grid: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
    marginBottom: "2rem"
  },
  infoGrid: {
    maxWidth: "1280px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem"
  }
};