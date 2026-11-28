import Logo from "../../assets/logo-text.png"
import { FiAlignRight } from "react-icons/fi";
function Navbar() {
  return (
    <div className="flex container mx-auto pt-3 justify-between items-center border-b-2 border-gray-50 pb-3">
<div>
  <img src={Logo} alt="" />
</div>

<div className="hidden md:block">
  <ul className="flex justify-between gap-3">
    <li className="text-[#DB2777]">Home</li>
    <li>Techonologies</li>
    <li>Projects</li>
    <li>About</li>
    <li>Contact</li>
  </ul>
</div>

<div className="flex gap-0 md:gap-3">
<button className="btn border-0 bg-white">Sign In</button>
<button className="btn bg-pink-700 mr-8 rounded-full text-white">Sign Up</button>

</div>

<div>
  <button className="text-lg md:text-3xl block md:hidden "><FiAlignRight /></button>
</div>
    </div>
    
  )
}

export default Navbar