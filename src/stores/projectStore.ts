import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Project, Task, Column, Subtask, Tag, Attachment, Priority } from '../types';
import { generateId } from '../utils/helpers';

interface ProjectStore {
  projects: Project[];
  tasks: Task[];

  // Project CRUD
  addProject: (name: string, emoji?: string) => string;
  updateProject: (id: string, updates: Partial<Pick<Project, 'name' | 'description' | 'emoji'>>) => void;
  deleteProject: (id: string) => void;
  toggleFavorite: (id: string) => void;

  // Column CRUD
  addColumn: (projectId: string, name: string, emoji?: string) => void;
  updateColumn: (columnId: string, updates: Partial<Pick<Column, 'name' | 'emoji'>>) => void;
  deleteColumn: (columnId: string) => void;
  reorderColumns: (projectId: string, columns: Column[]) => void;

  // Task CRUD
  addTask: (columnId: string, projectId: string, title: string) => string;
  updateTask: (taskId: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, targetColumnId: string, newOrder: number) => void;
  reorderTasks: (columnId: string, taskIds: string[]) => void;
  toggleTaskComplete: (taskId: string) => void;

  // Subtask operations
  addSubtask: (taskId: string, title: string) => void;
  updateSubtask: (taskId: string, subtaskId: string, updates: Partial<Subtask>) => void;
  deleteSubtask: (taskId: string, subtaskId: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;

  // Tag operations
  addTag: (projectId: string, name: string, color: string) => void;
  updateTag: (projectId: string, tagId: string, updates: Partial<Pick<Tag, 'name' | 'color'>>) => void;
  deleteTag: (projectId: string, tagId: string) => void;
  addTagToTask: (taskId: string, tagId: string) => void;
  removeTagFromTask: (taskId: string, tagId: string) => void;

  // Attachment operations
  addAttachment: (taskId: string, attachment: Omit<Attachment, 'id' | 'createdAt'>) => void;
  removeAttachment: (taskId: string, attachmentId: string) => void;

  // Getters
  getProjectById: (id: string) => Project | undefined;
  getTasksByColumn: (columnId: string) => Task[];
  getTasksByProject: (projectId: string) => Task[];
  getTaskById: (id: string) => Task | undefined;
}

// Seed data for first-time users
function createSeedData(): { projects: Project[]; tasks: Task[] } {
  const projectId = generateId();
  const col1Id = generateId();
  const col2Id = generateId();
  const col3Id = generateId();

  const projects: Project[] = [
    {
      id: projectId,
      name: 'My First Project',
      description: 'A sample project to get you started',
      emoji: '',
      isFavorite: true,
      columns: [
        { id: col1Id, name: 'To Do', emoji: '', projectId, order: 0 },
        { id: col2Id, name: 'In Progress', emoji: '', projectId, order: 1 },
        { id: col3Id, name: 'Done', emoji: '', projectId, order: 2 },
      ],
      tags: [
        { id: generateId(), name: 'Important', color: '#ef4444' },
        { id: generateId(), name: 'Personal', color: '#3b82f6' },
        { id: generateId(), name: 'Work', color: '#8b5cf6' },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  const tasks: Task[] = [
    {
      id: generateId(),
      title: 'Welcome to Kiro Todo!',
      description: 'This is your first task. Click on it to edit details, add subtasks, and more.',
      completed: false,
      priority: 'medium',
      dueDate: new Date().toISOString().split('T')[0],
      subtasks: [
        { id: generateId(), title: 'Explore the board view', completed: false },
        { id: generateId(), title: 'Try creating a new task', completed: false },
        { id: generateId(), title: 'Switch to list or calendar view', completed: false },
      ],
      tags: [],
      attachments: [],
      columnId: col1Id,
      projectId,
      order: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: generateId(),
      title: 'Create your own project',
      description: 'Use the sidebar to create a new project with custom columns.',
      completed: false,
      priority: 'low',
      dueDate: null,
      subtasks: [],
      tags: [],
      attachments: [],
      columnId: col1Id,
      projectId,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: generateId(),
      title: 'Customize your workflow',
      description: 'Add columns that match your workflow. Drag tasks between them.',
      completed: false,
      priority: 'high',
      dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      subtasks: [],
      tags: [],
      attachments: [],
      columnId: col2Id,
      projectId,
      order: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  return { projects, tasks };
}

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      projects: [],
      tasks: [],

      // Project CRUD
      addProject: (name: string, emoji = '') => {
        const id = generateId();
        const newProject: Project = {
          id,
          name,
          description: '',
          emoji,
          isFavorite: false,
          columns: [
            { id: generateId(), name: 'To Do', emoji: '', projectId: id, order: 0 },
            { id: generateId(), name: 'In Progress', emoji: '', projectId: id, order: 1 },
            { id: generateId(), name: 'Done', emoji: '', projectId: id, order: 2 },
          ],
          tags: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ projects: [...state.projects, newProject] }));
        return id;
      },

      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        }));
      },

      deleteProject: (id) => {
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          tasks: state.tasks.filter((t) => t.projectId !== id),
        }));
      },

      toggleFavorite: (id) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, isFavorite: !p.isFavorite } : p
          ),
        }));
      },

      // Column CRUD
      addColumn: (projectId, name, emoji = '') => {
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            const newColumn: Column = {
              id: generateId(),
              name,
              emoji,
              projectId,
              order: p.columns.length,
            };
            return { ...p, columns: [...p.columns, newColumn] };
          }),
        }));
      },

      updateColumn: (columnId, updates) => {
        set((state) => ({
          projects: state.projects.map((p) => ({
            ...p,
            columns: p.columns.map((c) =>
              c.id === columnId ? { ...c, ...updates } : c
            ),
          })),
        }));
      },

      deleteColumn: (columnId) => {
        set((state) => ({
          projects: state.projects.map((p) => ({
            ...p,
            columns: p.columns.filter((c) => c.id !== columnId),
          })),
          tasks: state.tasks.filter((t) => t.columnId !== columnId),
        }));
      },

      reorderColumns: (projectId, columns) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, columns } : p
          ),
        }));
      },

      // Task CRUD
      addTask: (columnId, projectId, title) => {
        const id = generateId();
        const tasks = get().tasks.filter((t) => t.columnId === columnId);
        const newTask: Task = {
          id,
          title,
          description: '',
          completed: false,
          priority: null,
          dueDate: null,
          subtasks: [],
          tags: [],
          attachments: [],
          columnId,
          projectId,
          order: tasks.length,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        set((state) => ({ tasks: [...state.tasks, newTask] }));
        return id;
      },

      updateTask: (taskId, updates) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
          ),
        }));
      },

      deleteTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== taskId),
        }));
      },

      moveTask: (taskId, targetColumnId, newOrder) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? { ...t, columnId: targetColumnId, order: newOrder, updatedAt: new Date().toISOString() }
              : t
          ),
        }));
      },

      reorderTasks: (columnId, taskIds) => {
        set((state) => ({
          tasks: state.tasks.map((t) => {
            if (t.columnId !== columnId) return t;
            const newOrder = taskIds.indexOf(t.id);
            return newOrder >= 0 ? { ...t, order: newOrder } : t;
          }),
        }));
      },

      toggleTaskComplete: (taskId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? { ...t, completed: !t.completed, updatedAt: new Date().toISOString() }
              : t
          ),
        }));
      },

      // Subtask operations
      addSubtask: (taskId, title) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  subtasks: [...t.subtasks, { id: generateId(), title, completed: false }],
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      updateSubtask: (taskId, subtaskId, updates) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  subtasks: t.subtasks.map((s) =>
                    s.id === subtaskId ? { ...s, ...updates } : s
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      deleteSubtask: (taskId, subtaskId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  subtasks: t.subtasks.filter((s) => s.id !== subtaskId),
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      toggleSubtask: (taskId, subtaskId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  subtasks: t.subtasks.map((s) =>
                    s.id === subtaskId ? { ...s, completed: !s.completed } : s
                  ),
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      // Tag operations
      addTag: (projectId, name, color) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? { ...p, tags: [...p.tags, { id: generateId(), name, color }] }
              : p
          ),
        }));
      },

      updateTag: (projectId, tagId, updates) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? {
                  ...p,
                  tags: p.tags.map((t) => (t.id === tagId ? { ...t, ...updates } : t)),
                }
              : p
          ),
        }));
      },

      deleteTag: (projectId, tagId) => {
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === projectId
              ? { ...p, tags: p.tags.filter((t) => t.id !== tagId) }
              : p
          ),
          tasks: state.tasks.map((t) =>
            t.projectId === projectId
              ? { ...t, tags: t.tags.filter((id) => id !== tagId) }
              : t
          ),
        }));
      },

      addTagToTask: (taskId, tagId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId && !t.tags.includes(tagId)
              ? { ...t, tags: [...t.tags, tagId], updatedAt: new Date().toISOString() }
              : t
          ),
        }));
      },

      removeTagFromTask: (taskId, tagId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? { ...t, tags: t.tags.filter((id) => id !== tagId), updatedAt: new Date().toISOString() }
              : t
          ),
        }));
      },

      // Attachment operations
      addAttachment: (taskId, attachment) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  attachments: [
                    ...t.attachments,
                    { ...attachment, id: generateId(), createdAt: new Date().toISOString() },
                  ],
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      removeAttachment: (taskId, attachmentId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? {
                  ...t,
                  attachments: t.attachments.filter((a) => a.id !== attachmentId),
                  updatedAt: new Date().toISOString(),
                }
              : t
          ),
        }));
      },

      // Getters
      getProjectById: (id) => get().projects.find((p) => p.id === id),
      getTasksByColumn: (columnId) =>
        get()
          .tasks.filter((t) => t.columnId === columnId)
          .sort((a, b) => a.order - b.order),
      getTasksByProject: (projectId) =>
        get().tasks.filter((t) => t.projectId === projectId),
      getTaskById: (id) => get().tasks.find((t) => t.id === id),
    }),
    {
      name: 'kiro-todo-projects',
      onRehydrate: () => {
        return (state) => {
          // Seed data for first-time users
          if (state && state.projects.length === 0) {
            const seed = createSeedData();
            state.projects = seed.projects;
            state.tasks = seed.tasks;
          }
        };
      },
    }
  )
);
