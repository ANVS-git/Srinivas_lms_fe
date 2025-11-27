import { useState } from "react";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";
import UserProfileUpdateForm from "./forms/UserProfileUpdateForm";
import API from "../api/axios";

function Header() {
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showUpdateProfile, setShowUpdateProfile] = useState(false);
  const [notifications, setNotifications] = useState([]); 
  const [showNotifications, setShowNotifications] = useState(false);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username"); 
  const userId= localStorage.getItem("userId");

  const handleSearch = () => {
    if (searchTerm.trim() === "") {
      alert("Please enter a keyword to search.");
      return;
    }
    alert(`Searching for: ${searchTerm}`);
    // Here, I have to integrate seacrh 
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    localStorage.removeItem("userId");
    window.location.href = "/"; 
  };

  const handleUpdateProfile = () => {
        setShowUpdateProfile(true); 
        setDropdownOpen(false);
  };

  const fetchNotifications = async () => {
  if (!token || !userId) return;

  try {
    const response = await API.get(`/notification/getNotifications/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setNotifications(response.data.data || []);
  } catch (err) {
    console.error("Failed to fetch notifications", err);
  }
};


const handleToggleNotifications = () => {
  setShowNotifications(!showNotifications);
  if (!showNotifications) {
    fetchNotifications(); // fetch only when opening
  }
};


  return (
    <header className="header">
      <div className="header-section header-left">
        <div className="logo">LMS</div>
      </div>

      <div className="header-section header-middle">
        <div className="search-container">
          <input
            className="search-bar"
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="#about">AboutUs</a>
          <a href="#contact">ContactUs</a>
        </nav>
      </div>

      <div className="header-section header-right">
        {!token ? (
          <>
            <button onClick={() => setShowLogin(true)} className="btn login-btn">
              Login
            </button>
            <button onClick={() => setShowRegister(true)} className="btn register-btn">
              Register
            </button>
          </>
        ) : (
          <div className="user-avatar-container">
            <div
              className="user-avatar"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {username ? username[0].toUpperCase() : "U"}
            </div>

            <div className="notification-icon" onClick={handleToggleNotifications}>
                🔔
               {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
            </div>

            {dropdownOpen && (
              <div className="user-dropdown">
                <p><strong>{username || "User"}</strong></p>
                <p>Role: {role}</p>
                
                <button onClick={handleUpdateProfile} className="btn updateProfile-btn">
                  Profile
                </button>
                <button onClick={handleLogout} className="btn logout-btn">
                  Logout
                </button>
              </div>
            )}
          </div>
        )}

         {/* Notifications Dropdown */}
            {showNotifications && (
            <div className="notifications-dropdown">
                  {notifications.length === 0 ? (
                  <p>No notifications</p>
             ) : (
                notifications.map((n, idx) => (
                    <div key={idx} className="notification-item">
                       {n.message} <br/>{n.createdAt}
                    </div>
                   ))
                  )}
              </div>
            )}
      </div>


      {showRegister && <RegisterForm closeForm={() => setShowRegister(false)} />}
      {showLogin && <LoginForm closeForm={() => setShowLogin(false)} />}
      {showUpdateProfile && <UserProfileUpdateForm className="profile-update-panel" userId={userId} token={token} onClose={() => setShowUpdateProfile(false)} />}
      
    </header>
  );
}

export default Header;
