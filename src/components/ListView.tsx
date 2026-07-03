import { useState } from 'react';
import { Project, Task } from '../types';
import { useProjectStore } from '../stores/projectStore';
import { formatDate } from '../utils/helpers';
import Icon from './Icon';
import '../styles/listview.css';
import { Filters } from '../pages/ProjectPage';

interface ListViewProps {
  project: Project;
  searchQuery: string;
  filters: Filters;
  onTaskClick: (taskId: string) => void;
}

type SortField = 'title' | 'dueDate' | 'priority' | 'column';
type SortDir = 'asc' | 'desc';

const priorityOrder = { high: 0, medium: 1, low: 2 };

export default function ListView({ project, searchQuery, filters, onTaskClick }: ListViewProps) {
  const { tasks, toggleTaskComplete } = useProjectStore();
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortDir, setSortDir] = useState<SortDir>('asc');

  let projectTasks = tasks.filter((t) => t.projectId === project.id);

  // Search
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    projectTasks = projectTasks.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    );
  }

  // Filters from global filter panel
  if (filters.priority !== 'all') {
    projectTasks = projectTasks.filter((t) => t.priority === filters.priority);
  }
  if (filters.columnId !== 'all') {
    projectTasks = projectTasks.filter((t) => t.columnId === filters.columnId);
  }
  if (filters.status === 'completed') {
    projectTasks = projectTasks.filter((t) => t.completed);
  } else if (filters.status === 'active') {
    projectTasks = projectTasks.filter((t) => !t.completed);
  }
  if (filters.tagId !== 'all') {
    projectTasks = projectTasks.filter((t) => t.tags.includes(filters.tagId));
  }

  // Sort
  projectTasks.sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'dueDate':
        comparison = (a.dueDate || 'z').localeCompare(b.dueDate || 'z');
        break;
      case 'priority': {
        const aPri = a.priority ? priorityOrder[a.priority] : 3;
        const bPri = b.priority ? priorityOrder[b.priority] : 3;
        comparison = aPri - bPri;
        break;
      }
      case 'column': {
        const aCol = project.columns.find((c) => c.id === a.columnId)?.name || '';
        const bCol = project.columns.find((c) => c.id === b.columnId)?.name || '';
        comparison = aCol.localeCompare(bCol);
        break;
      }
    }
    return sortDir === 'asc' ? comparison : -comparison;
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const getColumnName = (columnId: string) => {
    return project.columns.find((c) => c.id === columnId)?.name || '';
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return '↕';
    return sortDir === 'asc' ? '↑' : '↓';
  };

  return (
    <div className="list-view">
      <div className="list-table">
        <div className="list-table-header">
          <div className="list-cell list-cell-check"></div>
          <div className="list-cell list-cell-title" onClick={() => handleSort('title')}>
            Title {getSortIcon('title')}
          </div>
          <div className="list-cell list-cell-column" onClick={() => handleSort('column')}>
            Column {getSortIcon('column')}
          </div>
          <div className="list-cell list-cell-due" onClick={() => handleSort('dueDate')}>
            Due Date {getSortIcon('dueDate')}
          </div>
          <div className="list-cell list-cell-priority" onClick={() => handleSort('priority')}>
            Priority {getSortIcon('priority')}
          </div>
          <div className="list-cell list-cell-subtasks">Subtasks</div>
        </div>

        {projectTasks.length === 0 ? (
          <div className="list-empty">
            <p>No tasks match your criteria</p>
          </div>
        ) : (
          <div className="list-table-body">
            {projectTasks.map((task) => (
              <div
                key={task.id}
                className={`list-table-row ${task.completed ? 'completed' : ''}`}
                onClick={() => onTaskClick(task.id)}
              >
                <div className="list-cell list-cell-check">
                  <button
                    className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleTaskComplete(task.id);
                    }}
                  >
                    {task.completed && <Icon name="check" size={12} />}
                  </button>
                </div>
                <div className="list-cell list-cell-title">
                  <span className={task.completed ? 'line-through' : ''}>
                    {task.title}
                  </span>
                </div>
                <div className="list-cell list-cell-column">
                  <span className="column-pill">{getColumnName(task.columnId)}</span>
                </div>
                <div className="list-cell list-cell-due">
                  {task.dueDate ? formatDate(task.dueDate) : '—'}
                </div>
                <div className="list-cell list-cell-priority">
                  {task.priority && (
                    <span className={`priority-badge ${task.priority}`}>
                      {task.priority}
                    </span>
                  )}
                </div>
                <div className="list-cell list-cell-subtasks">
                  {task.subtasks.length > 0 && (
                    <span className="subtask-badge">
                      {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
