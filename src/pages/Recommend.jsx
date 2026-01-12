import { useNavigate } from "react-router-dom";

function Recommend() {
  const navigate = useNavigate();

  const select = (type) => {
    navigate("/style", { state: { hairType: type } });
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>머리 추천</h1>

      <div style={styles.buttons}>
        <button style={styles.btn} onClick={() => select("short")}>
          짧은 머리
        </button>
        <button style={styles.btn} onClick={() => select("middle")}>
          중간 머리
        </button>
        <button style={styles.btn} onClick={() => select("long")}>
          긴 머리
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    color: "white",
    marginTop: "100px",
  },
  title: {
    color: "#c9a24d",
    marginBottom: "40px",
  },
  buttons: {
    display: "flex",
    gap: "20px",
  },
  btn: {
    padding: "16px 28px",
    backgroundColor: "#161616",
    color: "white",
    border: "1px solid #c9a24d",
    cursor: "pointer",
    fontSize: "15px",
  },
};

export default Recommend;