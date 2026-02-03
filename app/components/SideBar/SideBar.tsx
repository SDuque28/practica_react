import { NavLink } from "react-router";
import { useState } from "react";
import "./Sidebar.css";

interface MenuItem {
  nombre: string;
  enlace: string;
  icono?: string;
}

interface User {
  id: number;
  name: string;
  role: string;
  email: string;
  telefono: string;
  git: string;
  desc: string;
  icon: string;
}

function Sidebar() {
  const [selectedUser, setSelectedUser] = useState<number>(1); // Default to Per1 (user 1)

  // User data
  const users: User[] = [
    { 
      id: 1, 
      name: "Juan Pérez", 
      role: "Administrador", 
      email: "juan.perez@email.com",
      telefono: "3148902399",
      git: "github.com/juanperez",
      desc: "Administrador del sistema",
      icon: "👨‍💼"
    },
    { 
      id: 2, 
      name: "María López", 
      role: "Usuario", 
      email: "maria.lopez@email.com",
      git: "github.com/marialopez",
      desc: "Usuario del sistema",
      telefono: "3116355586",
      icon: "👩‍💼"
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
              Per1
            </button>
            <span className="separator"> | </span>
            <button 
              className={`user-badge user-2 ${selectedUser === 2 ? 'active' : ''}`}
              onClick={() => setSelectedUser(2)}
            >
              Per2
            </button>
          </h2>
        </div>

        {/* Selected user profile */}
        <div className="selected-user-profile">
          {/* Circle with person icon */}
          <div className="profile-circle">
            <span className="profile-icon">{currentUser.icon}</span>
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