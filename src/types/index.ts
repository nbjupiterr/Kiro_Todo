export type Priority = 'low' | 'medium' | 'high';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  data: string; // base64
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority | null;
  dueDate: string | null;
  subtasks: Subtask[];
  tags: string[]; // tag IDs
  attachments: Attachment[];
  columnId: string;
  projectId: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Column {
  id: string;
  name: string;
  emoji: string;
  projectId: string;
  order: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  emoji: string;
  isFavorite: boolean;
  columns: Column[];
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}
