import { useState, useRef } from 'react';
import { useProjectStore } from '../stores/projectStore';
import { Priority } from '../types';
import Icon from './Icon';
import '../styles/modal.css';

interface TaskModalProps {
  taskId: string;
  projectId: string;
  onClose: () => void;
}

export default function TaskModal({ taskId, projectId, onClose }: TaskModalProps) {
  const {
    tasks,
    projects,
    updateTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
    addTagToTask,
    removeTagFromTask,
    addTag,
    deleteTag,
    addAttachment,
    removeAttachment,
  } = useProjectStore();

  const task = tasks.find((t) => t.id === taskId);
  const project = projects.find((p) => p.id === projectId);
  const [newSubtask, setNewSubtask] = useState('');
  const [showNewTag, setShowNewTag] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#f97316');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const TAG_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280'];

  if (!task || !project) return null;

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateTask(taskId, { title: e.target.value });
  };

  const handleDescChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateTask(taskId, { description: e.target.value });
  };

  const handlePriorityChange = (priority: Priority | null) => {
    updateTask(taskId, { priority });
  };

  const handleDueDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateTask(taskId, { dueDate: e.target.value || null });
  };

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      addSubtask(taskId, newSubtask.trim());
      setNewSubtask('');
    }
  };

  const handleDelete = () => {
    deleteTask(taskId);
    onClose();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        addAttachment(taskId, {
          name: file.name,
          type: file.type,
          size: file.size,
          data: reader.result as string,
        });
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const handleDownload = (attachment: { name: string; data: string; type: string }) => {
    const link = document.createElement('a');
    link.href = attachment.data;
    link.download = attachment.name;
    link.click();
  };

  const completedSubtasks = task.subtasks.filter((s) => s.completed).length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <button
            className={`modal-checkbox ${task.completed ? 'checked' : ''}`}
            onClick={() => updateTask(taskId, { completed: !task.completed })}
          >
            {task.completed && <Icon name="check" size={14} />}
          </button>
          <input
            className="modal-title-input"
            value={task.title}
            onChange={handleTitleChange}
            placeholder="Task title"
          />
          <button className="modal-close" onClick={onClose}>
            <Icon name="close" size={14} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <label className="modal-label">Description</label>
            <textarea
              className="modal-textarea"
              value={task.description}
              onChange={handleDescChange}
              placeholder="Add a description..."
              rows={3}
            />
          </div>

          <div className="modal-row">
            <div className="modal-section modal-section-half">
              <label className="modal-label">Due Date</label>
              <input
                type="date"
                className="modal-date-input"
                value={task.dueDate || ''}
                onChange={handleDueDateChange}
              />
            </div>

            <div className="modal-section modal-section-half">
              <label className="modal-label">Priority</label>
              <div className="modal-priority-options">
                {(['high', 'medium', 'low'] as Priority[]).map((p) => (
                  <button
                    key={p}
                    className={`modal-priority-btn ${p} ${task.priority === p ? 'active' : ''}`}
                    onClick={() => handlePriorityChange(task.priority === p ? null : p)}
                  >
                    <Icon name="flag" size={12} /> {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-section">
            <label className="modal-label">
              Subtasks {task.subtasks.length > 0 && `(${completedSubtasks}/${task.subtasks.length})`}
            </label>
            {task.subtasks.length > 0 && (
              <div className="modal-subtask-progress">
                <div
                  className="modal-subtask-progress-bar"
                  style={{
                    width: `${(completedSubtasks / task.subtasks.length) * 100}%`,
                  }}
                />
              </div>
            )}
            <ul className="modal-subtask-list">
              {task.subtasks.map((subtask) => (
                <li key={subtask.id} className="modal-subtask-item">
                  <button
                    className={`subtask-checkbox ${subtask.completed ? 'checked' : ''}`}
                    onClick={() => toggleSubtask(taskId, subtask.id)}
                  >
                    {subtask.completed && <Icon name="check" size={10} />}
                  </button>
                  <span className={`subtask-title ${subtask.completed ? 'completed' : ''}`}>
                    {subtask.title}
                  </span>
                  <button
                    className="subtask-delete"
                    onClick={() => deleteSubtask(taskId, subtask.id)}
                  >
                    <Icon name="close" size={10} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="modal-add-subtask">
              <input
                type="text"
                value={newSubtask}
                onChange={(e) => setNewSubtask(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddSubtask();
                }}
                placeholder="Add subtask..."
              />
              <button onClick={handleAddSubtask} disabled={!newSubtask.trim()}>
                Add
              </button>
            </div>
          </div>

          <div className="modal-section">
            <label className="modal-label">Tags</label>
            <div className="modal-tags">
              {project.tags.map((tag) => {
                const isSelected = task.tags.includes(tag.id);
                return (
                  <div key={tag.id} className="modal-tag-wrapper">
                    <button
                      className={`modal-tag-btn ${isSelected ? 'selected' : ''}`}
                      style={{
                        backgroundColor: isSelected ? tag.color + '20' : undefined,
                        borderColor: isSelected ? tag.color : undefined,
                        color: isSelected ? tag.color : undefined,
                      }}
                      onClick={() =>
                        isSelected
                          ? removeTagFromTask(taskId, tag.id)
                          : addTagToTask(taskId, tag.id)
                      }
                    >
                      {tag.name}
                    </button>
                    <button
                      className="modal-tag-delete"
                      onClick={() => deleteTag(projectId, tag.id)}
                      title="Delete tag"
                    >
                      <Icon name="close" size={8} />
                    </button>
                  </div>
                );
              })}
              {showNewTag ? (
                <div className="modal-new-tag-form">
                  <input
                    type="text"
                    value={newTagName}
                    onChange={(e) => setNewTagName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newTagName.trim()) {
                        addTag(projectId, newTagName.trim(), newTagColor);
                        setNewTagName('');
                        setShowNewTag(false);
                      }
                      if (e.key === 'Escape') setShowNewTag(false);
                    }}
                    placeholder="Tag name..."
                    autoFocus
                  />
                  <div className="modal-tag-colors">
                    {TAG_COLORS.map((color) => (
                      <button
                        key={color}
                        className={`modal-tag-color-btn ${newTagColor === color ? 'active' : ''}`}
                        style={{ backgroundColor: color }}
                        onClick={() => setNewTagColor(color)}
                      />
                    ))}
                  </div>
                  <button
                    className="modal-tag-save"
                    onClick={() => {
                      if (newTagName.trim()) {
                        addTag(projectId, newTagName.trim(), newTagColor);
                        setNewTagName('');
                        setShowNewTag(false);
                      }
                    }}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <button
                  className="modal-tag-add-btn"
                  onClick={() => setShowNewTag(true)}
                >
                  + New tag
                </button>
              )}
            </div>
          </div>

          <div className="modal-section">
            <label className="modal-label">
              Attachments {task.attachments.length > 0 && `(${task.attachments.length})`}
            </label>
            {task.attachments.length > 0 && (
              <ul className="modal-attachment-list">
                {task.attachments.map((att) => (
                  <li key={att.id} className="modal-attachment-item">
                    <span className="attachment-icon"><Icon name="paperclip" size={14} /></span>
                    <span className="attachment-name">{att.name}</span>
                    <span className="attachment-size">
                      {(att.size / 1024).toFixed(1)}KB
                    </span>
                    <button
                      className="attachment-download"
                      onClick={() => handleDownload(att)}
                    >
                      <Icon name="download" size={13} />
                    </button>
                    <button
                      className="attachment-remove"
                      onClick={() => removeAttachment(taskId, att.id)}
                    >
                      <Icon name="close" size={10} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button
              className="modal-upload-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <Icon name="paperclip" size={13} /> Add attachment
            </button>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
              multiple
            />
            <p className="attachment-hint">Max 2MB per file</p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-delete-btn" onClick={handleDelete}>
            <Icon name="trash" size={13} /> Delete task
          </button>
        </div>
      </div>
    </div>
  );
}
