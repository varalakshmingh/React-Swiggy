import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
const Header = () => {
  const[buttonReact, setButtonReact] = useState("Login");
  return(
      <div className="header">
    <div className='left-logo'>
     <img className = "logo" src = {LOGO_URL}/>
    </div>
    <div className='Nav-items'>
      <ul className='list-items'>
        <li>
          Home
        </li>
        <li>
          About Us
        </li>
        <li>
          Contact Us
        </li>
        <li>
          Cart
        </li>
        <li>
          <button onClick={() => {
            buttonReact === 'Login' ? setButtonReact('Logout') : setButtonReact('Login')
            }}
            >
            {buttonReact}
          </button>
        </li>
      </ul>
    </div>
  </div>
  )
}
export default Header;