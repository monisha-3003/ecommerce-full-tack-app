import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, ShoppingBag, ShoppingCart, UserRound, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-semibold transition ${
    isActive ? "bg-brand-50 text-brand-700" : "text-stone-700 hover:bg-stone-100 hover:text-ink"
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const links = (
    <>
      <NavLink to="/" className={navLinkClass} onClick={() => setOpen(false)}>
        Home
      </NavLink>
          <NavLink to="/products" className={navLinkClass} onClick={() => setOpen(false)}>
            Products
          </NavLink>
          {!user && (
            <NavLink to="/admin/login" className={navLinkClass} onClick={() => setOpen(false)}>
              Admin Portal
            </NavLink>
          )}
      {user && (
        <>
          <NavLink to="/orders" className={navLinkClass} onClick={() => setOpen(false)}>
            Orders
          </NavLink>
          <NavLink to="/profile" className={navLinkClass} onClick={() => setOpen(false)}>
            Profile
          </NavLink>
        </>
      )}
      {user?.role === "admin" && (
        <NavLink to="/admin" className={navLinkClass} onClick={() => setOpen(false)}>
          Admin
        </NavLink>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur">
      <nav className="container-pad flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-black text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-brand-600 text-white">
            <ShoppingBag size={20} />
          </span>
          ShopSphere
        </Link>

        <div className="hidden items-center gap-1 md:flex">{links}</div>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/cart" className="btn-secondary relative px-3" title="Cart">
            <ShoppingCart size={18} />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-rose-600 px-1 text-xs text-white">
                {count}
              </span>
            )}
          </Link>
          {user ? (
            <button type="button" onClick={handleLogout} className="btn-primary">
              Logout
            </button>
          ) : (
            <Link to="/login" className="btn-primary">
              <UserRound size={18} />
              Login
            </Link>
          )}
        </div>

        <button type="button" className="btn-secondary px-3 md:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-stone-200 bg-white p-4 md:hidden">
          <div className="flex flex-col gap-2">
            {links}
            <NavLink to="/cart" className={navLinkClass} onClick={() => setOpen(false)}>
              Cart ({count})
            </NavLink>
            {user ? (
              <button type="button" onClick={handleLogout} className="btn-primary mt-2">
                Logout
              </button>
            ) : (
              <Link to="/login" className="btn-primary mt-2" onClick={() => setOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
