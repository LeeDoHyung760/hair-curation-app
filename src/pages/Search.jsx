function Search() {
  return (
    <div style={{ color: "white" }}>
      <h1 style={{ color: "#c9a24d", marginBottom: "20px" }}>
        미용실 검색
      </h1>

      <p style={{ opacity: 0.7 }}>
        지역과 스타일에 맞는 미용실을 찾아보세요.
      </p>

      {/* 나중에 들어갈 영역 */}
      <div style={styles.placeholder}>
        미용실 목록 / 지도 영역
      </div>
    </div>
  );
}

const styles = {
  placeholder: {
    marginTop: "40px",
    height: "300px",
    backgroundColor: "#1e1e1e",
    border: "1px dashed #444",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#777",
  },
};

export default Search;