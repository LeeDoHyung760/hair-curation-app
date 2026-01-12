import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SideBar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* 햄버거 버튼 */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          top: "20px",
          left: "20px",
          fontSize: "24px",
          color: "white",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        ☰
      </div>

      {/* 사이드바 */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "220px",
            height: "100vh",
            backgroundColor: "#161616",
            borderRight: "1px solid white",
            padding: "80px 20px",
            color: "white",
            zIndex: 999,
          }}
        >
          <div
            style={{ marginBottom: "20px", cursor: "pointer" }}
            onClick={() => {
              setOpen(false);
              navigate("/");
            }}
          >
            🏠 홈
          </div>

          <div
            style={{ marginBottom: "20px", cursor: "pointer" }}
            onClick={() => {
              setOpen(false);
              navigate("/recommend");
            }}
          >
            ✂ 머리 추천
          </div>

          <div
            style={{ cursor: "pointer" }}
            onClick={() => {
              setOpen(false);
              navigate("/search");
            }}
          >
            🔍 미용실 검색
          </div>
        </div>
      )}
    </>
  );
}

export default SideBar;