import { NavLink } from "react-router";

const MyNavbar = ({to,children,className}) => {
  return (
    <NavLink to={to} className={({ isActive }) => `font-semibold p-3 text-[18px] ${className} ${isActive ? "text-[#23BE0A] border-1 border-[#23BE0A] rounded-md" : ""}`}>{children}</NavLink>
  );
};

export default MyNavbar;
