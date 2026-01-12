import { HiOutlineMenuAlt2 } from "react-icons/hi";
import "./Header.scss";
import { Link } from "react-router-dom";

const Header = () => {

  return (
    <header className="app-header">
      <div className="header-left">
        <HiOutlineMenuAlt2 size={24} className="burger-icon" />
      </div>

      <div className="header-center">
        <Link to="/" aria-label="Go to Starter">
          <img src="/assets/on_logo.png" alt="On Logo" className="logo" />
        </Link>
      </div>
    </header>
  )
}

export default Header
