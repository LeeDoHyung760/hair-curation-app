function Header() {
  return (
    <header style={styles.header}>
      <h1 style={styles.title}>헤어큐레이션</h1>
    </header>
  );
}

const styles = {
  header: {
    height: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderBottom: "1px solid #222",
  },
  title: {
    color: "#c9a24d",
    fontSize: "26px",
    letterSpacing: "2px",
    fontWeight: "600",
  },
};

export default Header;