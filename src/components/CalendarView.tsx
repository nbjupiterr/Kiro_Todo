import { useState } from 'react';
import { Project } from '../types';
import { useProjectStore } from '../stores/projectStore';
import { getDaysInMonth, getFirstDayOfMonth } from '../utils/helpers';
import '../styles/calendar.css';
import { Filters } from '../pages/ProjectPage';

interface CalendarViewProps {
  project: Project;
  searchQuery: string;
  filters: Filters;
  onTaskClick: (taskId: string) => void;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarView({ project, searchQuery, filters, onTaskClick }: CalendarViewProps) {
  const { tasks } = useProjectStore();
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  let projectTasks = tasks.filter((t) => t.projectId === project.id && t.dueDate);

  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    projectTasks = projectTasks.filter(
      (t) =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
    );
  }

  // Apply filters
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

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

  const getTasksForDate = (day: number) => {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return projectTasks.filter((t) => t.dueDate === dateStr);
  };

  const isToday = (day: number) => {
    return (
      today.getDate() === day &&
      today.getMonth() === currentMonth &&
      today.getFullYear() === currentYear
    );
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const goToToday = () => {
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  };

  const calendarCells = [];
  // Empty cells before first day
  for (let i = 0; i < firstDay; i++) {
    calendarCells.push(<div key={`empty-${i}`} className="calendar-cell empty" />);
  }
  // Day cells
  for (let day = 1; day <= daysInMonth; day++) {
    const dayTasks = getTasksForDate(day);
    calendarCells.push(
      <div key={day} className={`calendar-cell ${isToday(day) ? 'today' : ''}`}>
        <span className="calendar-day-number">{day}</span>
        <div className="calendar-day-tasks">
          {dayTasks.slice(0, 3).map((task) => (
            <button
              key={task.id}
              className={`calendar-task-pill ${task.completed ? 'completed' : ''} ${task.priority || ''}`}
              onClick={() => onTaskClick(task.id)}
              title={task.title}
            >
              {task.title.length > 15 ? task.title.substring(0, 15) + '...' : task.title}
            </button>
          ))}
          {dayTasks.length > 3 && (
            <span className="calendar-more">+{dayTasks.length - 3} more</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <div className="calendar-nav">
          <button className="calendar-nav-btn" onClick={prevMonth}>
            ←
          </button>
          <h3 className="calendar-month-title">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h3>
          <button className="calendar-nav-btn" onClick={nextMonth}>
            →
          </button>
        </div>
        <button className="calendar-today-btn" onClick={goToToday}>
          Today
        </button>
      </div>

      <div className="calendar-grid">
        {DAY_NAMES.map((day) => (
          <div key={day} className="calendar-day-header">
            {day}
          </div>
        ))}
        {calendarCells}
      </div>
    </div>
  );
}
