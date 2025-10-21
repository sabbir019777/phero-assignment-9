import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase-config";
import { useAuthState } from "react-firebase-hooks/auth";
import { signOut } from "firebase/auth";
import { useState } from "react";

export default function Navbar() {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    signOut(auth);
    navigate("/login");
  };

  return (
    <nav className="bg-green-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">GreenNest</Link>
      <ul className="flex items-center gap-4">
        <Link to="/">Home</Link>
        <Link to="/">Plants</Link>
        <Link to="/profile">My Profile</Link>
      </ul>
      <div className="relative">
        {user ? (
          <div>
            <img
              src={user.photoURL || "https://i.postimg.cc/0j4kX0gP/default-avatar.png"}
              alt="avatar"
              className="w-10 h-10 rounded-full cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow p-2">
                <p className="font-semibold">{user.displayName || "User"}</p>
                <p className="text-sm">{user.email}</p>
                <button
                  onClick={handleLogout}
                  className="mt-2 w-full bg-red-500 text-white py-1 rounded"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="bg-white text-green-600 px-3 py-1 rounded font-semibold">Login</Link>
            <Link to="/signup" className="bg-white text-green-600 px-3 py-1 rounded font-semibold">Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
