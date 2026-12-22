import { NavLink } from "react-router-dom";
import "../styles/header.scss";
import downloadIcon from "../assets/icons/download.svg";

const Header = () => {
  return (
    <div className="header">
      <div className="header-name">Stefan.</div>
      <div className="header-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <img src={downloadIcon} alt="download" />
      </div>
    </div>
  );
};

export default Header;
