import { useState } from "react";
import "./Sidebar.css";
import Santiago from "./images/santiago.png"
import Cesar from "./images/cesar.png"

interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  telefono: string;
  git: string;
  desc: string;
  icon: string;
  imageUrl?: string;
}

function Sidebar() {
  const [selectedUser, setSelectedUser] = useState<number>(1); // Default to Per1 (user 1)

  // User data
  const users: User[] = [
    { 
      id: 1, 
      name: "Santiago Duque", 
      role: "Administrador", 
      email: "santiago.duquer@autonoma.edu.co",
      telefono: "3217008773",
      git: "github.com/SDquue28",
      desc: "Administrador del sistema",
      icon: "👨‍💼",
      imageUrl: Santiago
    },
    { 
      id: 2, 
      name: "Cesar David Arias", 
      role: "Usuario", 
      email: "cesar.ariasp@autonoma.edu.co",
      git: "github.com/elcesar172006",
      desc: "Usuario del sistema",
      telefono: "3116355586",
      icon: "👩‍💼",
      imageUrl: Cesar
      
    }
  ];

  // Get the currently selected user
  const currentUser = users.find(user => user.id === selectedUser) || users[0];

  return (
    <aside className="sidebar">
      <div className="sidebar-top-section">
        <div className="users-header">
          <h2 className="users-title">
            <button 
              className={`user-badge user-1 ${selectedUser === 1 ? 'active' : ''}`}
              onClick={() => setSelectedUser(1)}
            >
              Persona 1
            </button>
            <span className="separator"> | </span>
            <button 
              className={`user-badge user-2 ${selectedUser === 2 ? 'active' : ''}`}
              onClick={() => setSelectedUser(2)}
            >
              Persona 2
            </button>
          </h2>
        </div>

        {/* Selected user profile */}
        <div className="selected-user-profile">
          {/* Circle with person icon */}
          <div className="profile-circle">
            {currentUser.imageUrl ? (
              <img 
                src={currentUser.imageUrl} 
                alt={currentUser.name}
                className="profile-image"
                onError={(e) => {
                  // Fallback to icon if image fails to load
                  e.currentTarget.style.display = 'none';
                }}
              />
            ) : (
              <span className="profile-icon">{currentUser.icon}</span>
            )}
          </div>
          
          {/* User info */}
          <div className="profile-info">
            <h3 className="profile-name">{currentUser.name}</h3>
            <p className="profile-role">{currentUser.role}</p>
            <p className="profile-email">{currentUser.email}</p>
            <p className="profile-email">{currentUser.git}</p>
            <div className="user-stats">
              <div className="stat-item">
                <span className="stat-label">Telefono:</span>
                <span className="stat-value">{currentUser.telefono}</span>
                
              </div>
              <div className="desc-item">
                <span className="desc-value">{currentUser.desc}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;