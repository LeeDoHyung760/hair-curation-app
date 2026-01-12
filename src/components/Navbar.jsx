import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>HAIR</div>

      <div style={styles.menu}>
        <Link to="/">홈</Link>
        <Link to="/info">스타일</Link>
        <Link to="/reserve">예약</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    height: "60px",
    padding: "0 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: "1px solid #222",
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold",
    color: "#b69245ff",
  },
  menu: {
    display: "flex",
    gap: "30px",
    fontSize: "14px",
  },
};

export default Navbar;