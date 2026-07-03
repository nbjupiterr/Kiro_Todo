import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProjectStore } from '../stores/projectStore';
import BoardView from '../components/BoardView';
import ListView from '../components/ListView';
import CalendarView from '../components/CalendarView';
import TaskModal from '../components/TaskModal';
import Icon from '../components/Icon';
import { getProjectAsset } from '../utils/helpers';
import '../styles/project.css';

type View = 'board' | 'list' | 'calendar';

export interface Filters {
  priority: string;
  columnId: string;
  status: string;
  tagId: string;
}

const defaultFilters: Filters = {
  priority: 'all',
  columnId: 'all',
  status: 'all',
  tagId: 'all',
};

export default function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { projects, updateProject, addTask } = useProjectStore();
  const project = projects.find((p) => p.id === projectId);

  const [activeView, setActiveView] = useState<View>('board');
  const [editingName, setEditingName] = useState(false);
  const [editingDesc, setEditingDesc] = useState(false);
  const [nameValue, setNameValue] = useState('');
  const [descValue, setDescValue] = useState('');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  const hasActiveFilters = Object.values(filters).some((v) => v !== 'all');

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project not found</h2>
        <p>Select a project from the sidebar or create a new one.</p>
      </div>
    );
  }

  const handleNameEdit = () => {
    setNameValue(project.name);
    setEditingName(true);
  };

  const handleNameSave = () => {
    if (nameValue.trim()) {
      updateProject(project.id, { name: nameValue.trim() });
    }
    setEditingName(false);
  };

  const handleDescEdit = () => {
    setDescValue(project.description);
    setEditingDesc(true);
  };

  const handleDescSave = () => {
    updateProject(project.id, { description: descValue });
    setEditingDesc(false);
  };

  const handleNewTask = () => {
    if (project.columns.length > 0) {
      const taskId = addTask(project.columns[0].id, project.id, 'New Task');
      setSelectedTaskId(taskId);
    }
  };

  return (
    <div className="project-page">
      <div className="project-header">
        <div className="project-header-row">
          <div className="project-header-text">
            <div className="project-title-area">
              {editingName ? (
            <input
              className="project-name-input"
              value={nameValue}
              onChange={(e) => setNameValue(e.target.value)}
              onBlur={handleNameSave}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleNameSave();
                if (e.key === 'Escape') setEditingName(false);
              }}
              autoFocus
            />
          ) : (
            <h1 className="project-name" onClick={handleNameEdit}>
              {project.name}
            </h1>
          )}
        </div>
        {editingDesc ? (
          <input
            className="project-desc-input"
            value={descValue}
            onChange={(e) => setDescValue(e.target.value)}
            onBlur={handleDescSave}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleDescSave();
              if (e.key === 'Escape') setEditingDesc(false);
            }}
            placeholder="Add a description..."
            autoFocus
          />
        ) : (
          <p className="project-description" onClick={handleDescEdit}>
            {project.description || 'Short description to place here...'}
          </p>
        )}
          </div>
          <img
            src={getProjectAsset(project.id)}
            alt=""
            className="project-header-asset"
          />
        </div>
      </div>

      <div className="project-toolbar">
        <div className="view-tabs">
          <button
            className={`view-tab ${activeView === 'list' ? 'active' : ''}`}
            onClick={() => setActiveView('list')}
          >
            <span className="view-tab-icon"><Icon name="list" size={14} /></span> List
          </button>
          <button
            className={`view-tab ${activeView === 'board' ? 'active' : ''}`}
            onClick={() => setActiveView('board')}
          >
            <span className="view-tab-icon"><Icon name="board" size={14} /></span> Board
          </button>
          <button
            className={`view-tab ${activeView === 'calendar' ? 'active' : ''}`}
            onClick={() => setActiveView('calendar')}
          >
            <span className="view-tab-icon"><Icon name="calendar" size={14} /></span> Calendar
          </button>
        </div>

        <div className="project-toolbar-right">
          <div className="search-box">
            <span className="search-icon"><Icon name="search" size={14} /></span>
            <input
              type="text"
              placeholder="Search task"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')}>
                <Icon name="close" size={10} />
              </button>
            )}
          </div>
          <button
            className={`btn-filter ${hasActiveFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Icon name="filter" size={14} /> Filter{hasActiveFilters ? ' •' : ''}
          </button>
          <button className="btn-new-task" onClick={handleNewTask}>
            <Icon name="plus" size={14} /> New task
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="filter-panel">
          <div className="filter-group">
            <label>Priority</label>
            <select
              value={filters.priority}
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            >
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Column</label>
            <select
              value={filters.columnId}
              onChange={(e) => setFilters({ ...filters, columnId: e.target.value })}
            >
              <option value="all">All</option>
              {project.columns.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.emoji} {col.name}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          {project.tags.length > 0 && (
            <div className="filter-group">
              <label>Tag</label>
              <select
                value={filters.tagId}
                onChange={(e) => setFilters({ ...filters, tagId: e.target.value })}
              >
                <option value="all">All</option>
                {project.tags.map((tag) => (
                  <option key={tag.id} value={tag.id}>
                    {tag.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          {hasActiveFilters && (
            <button
              className="filter-clear-btn"
              onClick={() => setFilters(defaultFilters)}
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      <div className="project-content">
        {activeView === 'board' && (
          <BoardView
            project={project}
            searchQuery={searchQuery}
            filters={filters}
            onTaskClick={setSelectedTaskId}
          />
        )}
        {activeView === 'list' && (
          <ListView
            project={project}
            searchQuery={searchQuery}
            filters={filters}
            onTaskClick={setSelectedTaskId}
          />
        )}
        {activeView === 'calendar' && (
          <CalendarView
            project={project}
            searchQuery={searchQuery}
            filters={filters}
            onTaskClick={setSelectedTaskId}
          />
        )}
      </div>

      {selectedTaskId && (
        <TaskModal
          taskId={selectedTaskId}
          projectId={project.id}
          onClose={() => setSelectedTaskId(null)}
        />
      )}
    </div>
  );
}
