export default function InfoPanel({ title, items }) {
  const styles = {
    panel: {
      backgroundColor: "rgba(30, 41, 59, 0.5)",
      backdropFilter: "blur(10px)",
      border: "1px solid #334155",
      borderRadius: "12px",
      padding: "1.5rem"
    },
    title: {
      fontSize: "1.25rem",
      fontWeight: "bold",
      color: "#e2e8f0",
      marginTop: 0,
      marginBottom: "1rem"
    },
    list: {
      listStyle: "none",
      padding: 0,
      margin: 0
    },
    item: {
      display: "flex",
      alignItems: "flex-start",
      gap: "0.5rem",
      color: "#94a3b8",
      fontSize: "0.875rem",
      marginBottom: "0.5rem"
    },
    bullet: {
      color: "#f97316",
      marginTop: "0.125rem"
    }
  };

  return (
    <div style={styles.panel}>
      <h3 style={styles.title}>{title}</h3>
      <ul style={styles.list}>
        {items.map((item, idx) => (
          <li key={idx} style={styles.item}>
            <span style={styles.bullet}>▸</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}