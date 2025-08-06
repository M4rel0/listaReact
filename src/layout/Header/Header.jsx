import Navbar from "../Navbar/Navbar";
import logo from "../../assets/logoOriginal.png";

const Header = () => {
  return (
    <div className="flex items-center justify-between p-5 bg-gray-300 text-black">
      <img className="w-32 h-auto" src={logo} alt="Logo Lefisc" />
      <Navbar />
    </div>
  );
};

export default Header;
