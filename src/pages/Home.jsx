function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>헤어큐레이션</h1>
      <p style={styles.text}>
        나에게 어울리는 헤어 스타일을 추천해드립니다
      </p>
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
    fontSize: "36px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "16px",
    opacity: 0.8,
  },
};

export default Home;