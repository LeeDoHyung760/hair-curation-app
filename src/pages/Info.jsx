import { useLocation } from "react-router-dom";

function Info() {
  const { state } = useLocation();
  const hairType = state?.hairType;

  if (!hairType) {
    return <div style={{ color: "white" }}>머리 유형을 선택해주세요</div>;
  }

  const titleMap = {
    short: "짧은 머리",
    middle: "중간 머리",
    long: "긴 머리",
  };

  const base = titleMap[hairType];

  return (
    <div>
      <h1 style={styles.mainTitle}>{base}</h1>

      <StyleBlock title={`${base} 1`} />
      <StyleBlock title={`${base} 2`} />
      <StyleBlock title={`${base} 3`} />
    </div>
  );
}

function StyleBlock({ title }) {
  return (
    <div style={styles.block}>
      <h2 style={styles.blockTitle}>{title}</h2>

      <div style={styles.grid}>
        <PhotoBox />
        <PhotoBox />
        <PhotoBox />
      </div>
    </div>
  );
}

function PhotoBox() {
  return <div style={styles.photo}>사진</div>;
}

const styles = {
  mainTitle: {
    color: "#c9a24d",
    marginBottom: "40px",
  },
  block: {
    marginBottom: "60px",
  },
  blockTitle: {
    color: "white",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },
  photo: {
    height: "200px",
    backgroundColor: "#eaeaea",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#999",
    borderRadius: "10px",
  },
};

export default Info;