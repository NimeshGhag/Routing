import { NavLink } from "react-router-dom";
const Nav = () => {

  return (
    <div className="flex gap-8 justify-center text-2xl">
      <NavLink
        className={({ isActive }) => (isActive ? "text-pink-300" : "")}
        to="/"
      >
        Home
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "text-pink-300" : "")}
        to="/products"
      >
        Products
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "text-pink-300" : "")}
        to="/about"
      >
        About
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? "text-pink-300" : "")}
        to="/service"
      >
        Service
      </NavLink>
    </div>
  );
};

export default Nav;
