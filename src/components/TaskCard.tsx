import { Task } from '../types';
import { useProjectStore } from '../stores/projectStore';
import { formatDate } from '../utils/helpers';
import Icon from './Icon';
import '../styles/taskcard.css';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
  isDragging?: boolean;
}

export default function TaskCard({ task, onClick, isDragging }: TaskCardProps) {
  const { toggleTaskComplete, projects } = useProjectStore();
  const project = projects.find((p) => p.id === task.projectId);

  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;
  const totalSubtasks = task.subtasks.length;

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleTaskComplete(task.id);
  };

  const getTagColor = (tagId: string) => {
    return project?.tags.find((t) => t.id === tagId)?.color || '#6b7280';
  };

  const getTagName = (tagId: string) => {
    return project?.tags.find((t) => t.id === tagId)?.name || '';
  };

  return (
    <div
      className={`task-card ${isDragging ? 'dragging' : ''} ${task.completed ? 'completed' : ''}`}
      onClick={onClick}
    >
      <div className="task-card-top">
        <button
          className={`task-card-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={handleCheckboxClick}
        >
          {task.completed && <Icon name="check" size={12} />}
        </button>
        <div className="task-card-menu">
          <Icon name="more" size={14} />
        </div>
      </div>

      <h4 className={`task-card-title ${task.completed ? 'completed' : ''}`}>
        {task.title}
      </h4>

      {task.description && (
        <p className="task-card-description">
          {task.description.length > 80
            ? task.description.substring(0, 80) + '...'
            : task.description}
        </p>
      )}

      {task.tags.length > 0 && (
        <div className="task-card-tags">
          {task.tags.slice(0, 3).map((tagId) => (
            <span
              key={tagId}
              className="task-card-tag"
              style={{ backgroundColor: getTagColor(tagId) + '20', color: getTagColor(tagId) }}
            >
              {getTagName(tagId)}
            </span>
          ))}
        </div>
      )}

      {totalSubtasks > 0 && (
        <div className="task-card-subtasks">
          <span className="subtask-label">Subtask</span>
          <span className="subtask-count">
            {completedSubtasks}/{totalSubtasks}
          </span>
          <div className="subtask-segments">
            {task.subtasks.map((subtask, i) => (
              <div
                key={i}
                className={`subtask-segment ${subtask.completed ? 'completed' : ''}`}
              />
            ))}
          </div>
        </div>
      )}

      <div className="task-card-footer">
        {task.dueDate && (
          <span className="task-card-badge date">
            <Icon name="calendar" size={11} /> {formatDate(task.dueDate)}
          </span>
        )}
        {task.priority && (
          <span className={`task-card-badge priority ${task.priority}`}>
            <Icon name="flag" size={11} /> {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        )}
        {task.attachments.length > 0 && (
          <span className="task-card-badge">
            <Icon name="paperclip" size={11} /> {task.attachments.length}
          </span>
        )}
      </div>
    </div>
  );
}
