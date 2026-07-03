import { useProjectStore } from '../stores/projectStore';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../utils/helpers';
import Icon from '../components/Icon';
import '../styles/today.css';

export default function TodayPage() {
  const { tasks, projects, toggleTaskComplete } = useProjectStore();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter((t) => t.dueDate === today);
  const overdueTasks = tasks.filter((t) => {
    if (!t.dueDate || t.completed) return false;
    return t.dueDate < today;
  });

  const getProjectName = (projectId: string) => {
    return projects.find((p) => p.id === projectId)?.name || '';
  };

  return (
    <div className="today-page">
      <div className="today-header">
        <div className="today-header-text">
          <h1>Today</h1>
          <p className="today-date">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
        <img
          src="/assets/open-doodles-reading-side.gif"
          alt=""
          className="today-header-asset"
        />
      </div>

      {overdueTasks.length > 0 && (
        <div className="today-section">
          <h2 className="today-section-title overdue">
            Overdue <span className="task-count">{overdueTasks.length}</span>
          </h2>
          <ul className="today-task-list">
            {overdueTasks.map((task) => (
              <li key={task.id} className="today-task-item">
                <button
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTaskComplete(task.id)}
                >
                  {task.completed && <Icon name="check" size={12} />}
                </button>
                <div
                  className="today-task-content"
                  onClick={() => navigate(`/project/${task.projectId}`)}
                >
                  <span className="today-task-title">{task.title}</span>
                  <span className="today-task-meta">
                    {getProjectName(task.projectId)} • {formatDate(task.dueDate)}
                  </span>
                </div>
                {task.priority && (
                  <span className={`priority-badge ${task.priority}`}>
                    {task.priority}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="today-section">
        <h2 className="today-section-title">
          Due Today <span className="task-count">{todayTasks.length}</span>
        </h2>
        {todayTasks.length === 0 ? (
          <div className="today-empty">
            <img
              src="/assets/open-doodles-man-holding-a-mag-with-coffee.svg"
              alt="No tasks"
              className="today-empty-illustration"
            />
            <p>No tasks due today. Enjoy your free time!</p>
          </div>
        ) : (
          <ul className="today-task-list">
            {todayTasks.map((task) => (
              <li key={task.id} className="today-task-item">
                <button
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleTaskComplete(task.id)}
                >
                  {task.completed && <Icon name="check" size={12} />}
                </button>
                <div
                  className="today-task-content"
                  onClick={() => navigate(`/project/${task.projectId}`)}
                >
                  <span className={`today-task-title ${task.completed ? 'completed' : ''}`}>
                    {task.title}
                  </span>
                  <span className="today-task-meta">
                    {getProjectName(task.projectId)}
                  </span>
                </div>
                {task.priority && (
                  <span className={`priority-badge ${task.priority}`}>
                    {task.priority}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
