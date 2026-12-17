
import { Search, Bell, UserCircle } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    setSearch(e.target.value);
    navigate("/tasks", {
      state: { search: e.target.value }
    });
  };

  return (
    <div className="navbar">
      <div>
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your task overview.</p>
      </div>

      <div className="navbar-right">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={handleSearch}
          />
        </div>

        <Bell size={22} />
        <UserCircle size={30} />
      </div>
    </div>
  );
}

export default Navbar;
