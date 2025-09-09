import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Users from "./Users";
import Posts from "./Posts";
import Profile from "./Profile";

export default function Dashboard() {
  const [active, setActive] = useState("Users");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");

    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const render = () => {
    if (active === "Users") return <Users />;
    if (active === "Posts") return <Posts />;
    if (active === "Profile") return <Profile />;
    return <p>Select a section</p>;
  };

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-white border-r">
        <h1 className="text-xl font-bold p-4 border-b">Dashboard</h1>
        <nav>
          {["Users", "Posts", "Profile"].map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`w-full text-left px-4 py-2 ${
                active === s ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"
              }`}
            >
              {s}
            </button>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="flex justify-between items-center px-6 py-4 bg-white border-b">
          <h2 className="text-lg font-semibold">Application Title</h2>
          <div>
            <span className="mr-4 text-gray-600">
              Welcome, {user?.firstName || "User"}
            </span>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-1 rounded"
            >
              Logout
            </button>
          </div>
        </header>
        <main className="p-6 overflow-y-auto bg-gray-50">{render()}</main>
      </div>
    </div>
  );
}
