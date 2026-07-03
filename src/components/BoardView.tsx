import { useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  horizontalListSortingStrategy,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Project, Task } from '../types';
import { useProjectStore } from '../stores/projectStore';
import TaskCard from './TaskCard';
import Icon from './Icon';
import '../styles/board.css';
import { Filters } from '../pages/ProjectPage';

interface BoardViewProps {
  project: Project;
  searchQuery: string;
  filters: Filters;
  onTaskClick: (taskId: string) => void;
}

export default function BoardView({ project, searchQuery, filters, onTaskClick }: BoardViewProps) {
  const { tasks, addTask, addColumn, updateColumn, deleteColumn, moveTask, reorderTasks, reorderColumns } =
    useProjectStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [showNewColumn, setShowNewColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const getColumnTasks = (columnId: string) => {
    let columnTasks = tasks
      .filter((t) => t.columnId === columnId)
      .sort((a, b) => a.order - b.order);

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      columnTasks = columnTasks.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query)
      );
    }

    // Apply filters
    if (filters.priority !== 'all') {
      columnTasks = columnTasks.filter((t) => t.priority === filters.priority);
    }
    if (filters.status === 'completed') {
      columnTasks = columnTasks.filter((t) => t.completed);
    } else if (filters.status === 'active') {
      columnTasks = columnTasks.filter((t) => !t.completed);
    }
    if (filters.tagId !== 'all') {
      columnTasks = columnTasks.filter((t) => t.tags.includes(filters.tagId));
    }

    return columnTasks;
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;

    const overColumn = project.columns.find((c) => c.id === over.id);
    if (overColumn && activeTask.columnId !== overColumn.id) {
      moveTask(activeTask.id, overColumn.id, 0);
      return;
    }

    const overTask = tasks.find((t) => t.id === over.id);
    if (overTask && activeTask.id !== overTask.id) {
      if (activeTask.columnId !== overTask.columnId) {
        moveTask(activeTask.id, overTask.columnId, overTask.order);
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;

    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;

    const overTask = tasks.find((t) => t.id === over.id);
    if (overTask && activeTask.columnId === overTask.columnId && activeTask.id !== overTask.id) {
      const columnTasks = tasks
        .filter((t) => t.columnId === activeTask.columnId)
        .sort((a, b) => a.order - b.order);
      const oldIndex = columnTasks.findIndex((t) => t.id === active.id);
      const newIndex = columnTasks.findIndex((t) => t.id === over.id);
      const reordered = arrayMove(columnTasks, oldIndex, newIndex);
      reorderTasks(
        activeTask.columnId,
        reordered.map((t) => t.id)
      );
    }
  };

  const handleAddColumn = () => {
    if (newColumnName.trim()) {
      addColumn(project.id, newColumnName.trim());
      setNewColumnName('');
      setShowNewColumn(false);
    }
  };

  return (
    <div className="board-view">
      {project.columns.length === 0 ? (
        <div className="board-empty-state">
          <img
            src="/assets/open-doodles-man-climbing-out-of-the-box.svg"
            alt="No columns yet"
            className="empty-illustration"
          />
          <h3>No columns yet</h3>
          <p>Add a column to start organizing your tasks</p>
          <button
            className="btn-new-task"
            onClick={() => setShowNewColumn(true)}
          >
            <Icon name="plus" size={14} /> Add Column
          </button>
        </div>
      ) : (
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="board-columns">
          {project.columns
            .filter((col) => filters.columnId === 'all' || col.id === filters.columnId)
            .sort((a, b) => a.order - b.order)
            .map((column) => (
              <BoardColumn
                key={column.id}
                column={column}
                tasks={getColumnTasks(column.id)}
                projectId={project.id}
                onTaskClick={onTaskClick}
                onAddTask={(title) => addTask(column.id, project.id, title)}
                onUpdateColumn={(updates) => updateColumn(column.id, updates)}
                onDeleteColumn={() => deleteColumn(column.id)}
              />
            ))}

          {showNewColumn ? (
            <div className="board-new-column">
              <input
                type="text"
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddColumn();
                  if (e.key === 'Escape') {
                    setShowNewColumn(false);
                    setNewColumnName('');
                  }
                }}
                onBlur={() => {
                  if (!newColumnName.trim()) setShowNewColumn(false);
                  else handleAddColumn();
                }}
                placeholder="Column name..."
                autoFocus
              />
            </div>
          ) : (
            <button
              className="board-add-column-btn"
              onClick={() => setShowNewColumn(true)}
            >
              <Icon name="plus" size={14} /> Add Column
            </button>
          )}
        </div>

        <DragOverlay>
          {activeTask && (
            <TaskCard task={activeTask} onClick={() => {}} isDragging />
          )}
        </DragOverlay>
      </DndContext>
      )}
    </div>
  );
}

interface BoardColumnProps {
  column: { id: string; name: string; emoji: string };
  tasks: Task[];
  projectId: string;
  onTaskClick: (taskId: string) => void;
  onAddTask: (title: string) => void;
  onUpdateColumn: (updates: { name?: string; emoji?: string }) => void;
  onDeleteColumn: () => void;
}

function BoardColumn({
  column,
  tasks,
  onTaskClick,
  onAddTask,
  onUpdateColumn,
  onDeleteColumn,
}: BoardColumnProps) {
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [nameValue, setNameValue] = useState(column.name);

  const { setNodeRef } = useSortable({
    id: column.id,
    data: { type: 'column' },
  });

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      onAddTask(newTaskTitle.trim());
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const handleNameSave = () => {
    if (nameValue.trim()) {
      onUpdateColumn({ name: nameValue.trim() });
    }
    setEditingName(false);
  };

  return (
    <div className="board-column" ref={setNodeRef}>
      <div className="board-column-header">
        <div className="board-column-title">
          {editingName ? (
            <input
              className="column-name-input"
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
            <span className="column-name">{column.name}</span>
          )}
          <span className="column-count">{tasks.length}</span>
        </div>
        <div className="board-column-actions">
          <button
            className="column-menu-btn"
            onClick={() => setShowMenu(!showMenu)}
          >
            <Icon name="more" size={14} />
          </button>
          {showMenu && (
            <>
              <div className="column-menu-overlay" onClick={() => setShowMenu(false)} />
              <div className="column-menu">
                <button
                  onClick={() => {
                    setEditingName(true);
                    setShowMenu(false);
                  }}
                >
                  <Icon name="edit" size={13} /> Rename
                </button>
                <button className="danger" onClick={onDeleteColumn}>
                  <Icon name="trash" size={13} /> Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="board-column-tasks">
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <SortableTaskCard
              key={task.id}
              task={task}
              onClick={() => onTaskClick(task.id)}
            />
          ))}
        </SortableContext>
      </div>

      {showAddTask ? (
        <div className="board-add-task-form">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddTask();
              if (e.key === 'Escape') {
                setShowAddTask(false);
                setNewTaskTitle('');
              }
            }}
            onBlur={() => {
              if (!newTaskTitle.trim()) setShowAddTask(false);
              else handleAddTask();
            }}
            placeholder="Task title..."
            autoFocus
          />
        </div>
      ) : (
        <button
          className="board-add-task-btn"
          onClick={() => setShowAddTask(true)}
        >
          <Icon name="plus" size={13} /> Add task
        </button>
      )}
    </div>
  );
}

function SortableTaskCard({ task, onClick }: { task: Task; onClick: () => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} onClick={onClick} />
    </div>
  );
}
