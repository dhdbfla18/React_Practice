import { NavLink } from "react-router-dom";

const s = ({ isActive }) => ({
  margin: 10,
  backgroundColor: "blue",
  color: "white",
  fontWeight: isActive ? "bold" : "normal",
});

export default function Nav() {
  return (
    <nav>
      <NavLink style={s} to="/">
        홈
      </NavLink>
      <NavLink style={s} to="/documents">
        문서목록
      </NavLink>
      <NavLink style={s} to="/upload">
        업로드
      </NavLink>
    </nav>
  );
}
