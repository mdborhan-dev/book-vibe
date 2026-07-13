import { NavLink } from "react-router";
import MyNavbar from "./MyNavbar";
import "../../index.css"

const Navbar = () => {
  const navItems = [
    {
      path: "/",
      pathText: "Home",
    },
    {
      path: "/books",
      pathText: "Listed Boooks"
    },
    {
      path: "/dashboard",
      pathText: "Pages to Read"
    }
  ]
  return (
    <div className="container mx-auto flex justify-between items-center my-10">
      <h2 className="text-3xl font-bold">Book Vibe</h2>
      <div className="flex justify-between items-center gap-2">
        {
          navItems.map((item, index) => (
            <MyNavbar key={index} to={item.path}>{ item.pathText}</MyNavbar>
          ))
        }
      </div>
      <div className="flex gap-2">
        <button className="btn btn-primary">Sign In</button>
        <button className="btn btn-secondary">Sign Up</button>
      </div>
    </div>
  );
};

export default Navbar;
