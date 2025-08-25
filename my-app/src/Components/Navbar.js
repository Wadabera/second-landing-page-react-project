import React,{useState} from 'react'
import Logo from '../assets/pizzaLogo.png';
import { Link } from "react-router-dom";
import '../Styles/Navbar.css'





import { FaBars } from "react-icons/fa"; // hamburger menu icon

function Navbar() {
  const toggleNavbar = () => {
    setopenLinks(!openLinks);
  }
  const [openLinks, setopenLinks] = useState(false);
  return (
    <div className="navbar">
      <div className="leftSide" id={openLinks ? "open" : "close"}>
        <img src={Logo} alt="Navbar Logo" />
        <div className='hiddenLinks'>
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>

        </div>
      </div>
      <div className="rightSide">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <button onClick={toggleNavbar}>
          <FaBars size={25} />
        </button>
      </div>
    </div>
  );
}


export default Navbar
