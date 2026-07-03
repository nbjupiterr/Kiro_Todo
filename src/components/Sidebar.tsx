import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useProjectStore } from '../stores/projectStore';
import { useAuthStore } from '../stores/authStore';
import ProfileModal from './ProfileModal';
import Icon from './Icon';
import '../styles/sidebar.css';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { projects, addProject, deleteProject, toggleFavorite } = useProjectStore();
  const { profile, logout } = useAuthStore();
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [contextMenu, setContextMenu] = useState<{ projectId: string; x: number; y: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfile, setShowProfile] = useState(false);

  const favorites = projects.filter((p) => p.isFavorite);
  const filteredProjects = searchQuery
    ? projects.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : projects;

  const handleAddProject = () => {
    if (newProjectName.trim()) {
      const id = addProject(newProjectName.trim());
      setNewProjectName('');
      setShowNewProject(false);
      navigate(`/project/${id}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddProject();
    if (e.key === 'Escape') {
      setShowNewProject(false);
      setNewProjectName('');
    }
  };

  const handleContextMenu = (e: React.MouseEvent, projectId: string) => {
    e.preventDefault();
    setContextMenu({ projectId, x: e.clientX, y: e.clientY });
  };

  const handleDeleteProject = () => {
    if (contextMenu) {
      deleteProject(contextMenu.projectId);
      setContextMenu(null);
      if (location.pathname.includes(contextMenu.projectId)) {
        navigate('/');
      }
    }
  };

  const handleToggleFavorite = () => {
    if (contextMenu) {
      toggleFavorite(contextMenu.projectId);
      setContextMenu(null);
    }
  };

  const isActive = (path: string) => location.pathname === path;
  const isProjectActive = (id: string) => location.pathname === `/project/${id}`;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-user" onClick={() => setShowProfile(true)}>
          <div className="sidebar-avatar" style={{ background: profile.avatarColor }}>
            <img src={profile.avatar} alt="Avatar" className="sidebar-avatar-img" />
          </div>
          <span className="sidebar-username">{profile.name}</span>
          <span className="sidebar-user-arrow"><Icon name="chevron-right" size={12} /></span>
        </div>
      </div>

      {/* Search */}
      <div className="sidebar-search">
        <Icon name="search" size={14} className="sidebar-search-icon" />
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="sidebar-search-clear" onClick={() => setSearchQuery('')}>
            <Icon name="close" size={10} />
          </button>
        )}
      </div>

      <nav className="sidebar-nav">
        <button
          className={`sidebar-nav-item ${isActive('/') ? 'active' : ''}`}
          onClick={() => navigate('/')}
        >
          <span className="sidebar-nav-icon"><Icon name="calendar" size={16} /></span>
          <span>Today</span>
        </button>
        <button className="sidebar-nav-item">
          <span className="sidebar-nav-icon"><Icon name="tag" size={16} /></span>
          <span>Filters & Labels</span>
        </button>
      </nav>

      {/* Favorites */}
      {favorites.length > 0 && (
        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Favorites</h3>
          <ul className="sidebar-project-list">
            {favorites.map((project) => (
              <li
                key={project.id}
                className={`sidebar-project-item ${isProjectActive(project.id) ? 'active' : ''}`}
                onClick={() => navigate(`/project/${project.id}`)}
                onContextMenu={(e) => handleContextMenu(e, project.id)}
              >
                <span className="sidebar-project-icon"><Icon name="folder" size={15} /></span>
                <span className="sidebar-project-name">{project.name}</span>
                <button
                  className="sidebar-favorite-btn active"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(project.id);
                  }}
                  title="Remove from favorites"
                >
                  <Icon name="star" size={12} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* My Projects */}
      <div className="sidebar-section">
        <h3 className="sidebar-section-title">My Projects</h3>
        <ul className="sidebar-project-list">
          {filteredProjects.map((project) => (
            <li
              key={project.id}
              className={`sidebar-project-item ${isProjectActive(project.id) ? 'active' : ''}`}
              onClick={() => navigate(`/project/${project.id}`)}
              onContextMenu={(e) => handleContextMenu(e, project.id)}
            >
              <span className="sidebar-project-icon"><Icon name="folder" size={15} /></span>
              <span className="sidebar-project-name">{project.name}</span>
              <button
                className={`sidebar-favorite-btn ${project.isFavorite ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(project.id);
                }}
                title={project.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Icon name={project.isFavorite ? 'star' : 'star-outline'} size={12} />
              </button>
            </li>
          ))}
        </ul>

        {showNewProject ? (
          <div className="sidebar-new-project-input">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => {
                if (!newProjectName.trim()) {
                  setShowNewProject(false);
                }
              }}
              placeholder="Project name..."
              autoFocus
            />
          </div>
        ) : (
          <button
            className="sidebar-add-project"
            onClick={() => setShowNewProject(true)}
          >
            <span>+</span>
            <span>Add a Project</span>
          </button>
        )}
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-footer-btn" onClick={() => setShowProfile(true)}>
          <Icon name="settings" size={14} /> Settings
        </button>
        <div className="sidebar-footer-divider"></div>
        <button className="sidebar-footer-btn sidebar-logout" onClick={logout}>
          <Icon name="logout" size={14} /> Log out
        </button>
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <>
          <div className="context-menu-overlay" onClick={() => setContextMenu(null)} />
          <div className="context-menu" style={{ top: contextMenu.y, left: contextMenu.x }}>
            <button onClick={handleToggleFavorite}>
              {projects.find((p) => p.id === contextMenu.projectId)?.isFavorite
                ? 'Remove from Favorites'
                : 'Add to Favorites'}
            </button>
            <button className="danger" onClick={handleDeleteProject}>
              Delete Project
            </button>
          </div>
        </>
      )}

      {/* Profile Modal */}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </aside>
  );
}
