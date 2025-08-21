import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* 左边 Logo 图片 */}
      <div className="logo">
        < img src="/images/logo.png" alt="Jingrui Luo Logo" />
      </div>

      {/* 右边导航链接 */}
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}