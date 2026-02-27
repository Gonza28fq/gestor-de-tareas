import { useState } from 'react';
import { Check, Trash2, Edit, Calendar, Tag, ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import type { Task } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useTasks } from '../contexts/TaskContext';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const priorityColors = {
  low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const priorityLabels = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
};

export default function TaskCard({ task, onToggle, onEdit, onDelete }: TaskCardProps) {
  const { addSubtask, toggleSubtask, deleteSubtask } = useTasks();
  const [expanded, setExpanded] = useState(false);
  const [newSubtask, setNewSubtask] = useState('');
  const [addingSubtask, setAddingSubtask] = useState(false);
  const [loadingSubtask, setLoadingSubtask] = useState(false);

  const completedSubtasks = task.subtasks?.filter((s) => s.completed).length ?? 0;
  const totalSubtasks = task.subtasks?.length ?? 0;

  const handleAddSubtask = async () => {
    if (!newSubtask.trim()) return;
    setLoadingSubtask(true);
    try {
      await addSubtask(task._id, newSubtask.trim());
      setNewSubtask('');
      setAddingSubtask(false);
    } finally {
      setLoadingSubtask(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddSubtask();
    if (e.key === 'Escape') {
      setAddingSubtask(false);
      setNewSubtask('');
    }
  };

  return (
    <div
      className={`bg-[#c5bdf8] dark:bg-gray-800 rounded-lg shadow-sm border-l-4 ${
        task.completed
          ? 'border-green-500 opacity-75'
          : task.priority === 'high'
          ? 'border-red-500'
          : task.priority === 'medium'
          ? 'border-yellow-500'
          : 'border-blue-500'
      }`}
    >
      {/* Card principal */}
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task._id)}
            className={`mt-1 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
              task.completed
                ? 'bg-green-500 border-green-500'
                : 'border-gray-300 dark:border-gray-500 hover:border-green-500'
            }`}
          >
            {task.completed && <Check className="w-3 h-3 text-white" />}
          </button>

          {/* Contenido */}
          <div className="flex-1 min-w-0">
            <h3 className={`font-semibold ${
              task.completed
                ? 'line-through text-gray-400 dark:text-gray-500'
                : 'text-gray-800 dark:text-white'
            }`}>
              {task.title}
            </h3>

            {task.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{task.description}</p>
            )}

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {task.category && (
                <span className="inline-flex items-center gap-1 text-xs bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-1 rounded">
                  <Tag className="w-3 h-3" />
                  {task.category}
                </span>
              )}
              <span className={`text-xs px-2 py-1 rounded ${priorityColors[task.priority]}`}>
                {priorityLabels[task.priority]}
              </span>
              {task.dueDate && (
                <span className="inline-flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                  <Calendar className="w-3 h-3" />
                  {format(new Date(task.dueDate), 'dd MMM yyyy', { locale: es })}
                </span>
              )}
              {/* Progreso subtareas */}
              {totalSubtasks > 0 && (
                <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <Check className="w-3 h-3" />
                  {completedSubtasks}/{totalSubtasks}
                </span>
              )}
            </div>

            {/* Barra de progreso */}
            {totalSubtasks > 0 && (
              <div className="mt-2 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full transition-all duration-300"
                  style={{ width: `${(completedSubtasks / totalSubtasks) * 100}%` }}
                />
              </div>
            )}
          </div>

          {/* Acciones */}
          <div className="flex gap-2 items-center">
            <button
              onClick={() => onEdit(task)}
              className="text-blue-600 hover:text-blue-700 p-1 hover:bg-blue-50 dark:hover:bg-blue-900 rounded transition"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="text-red-600 hover:text-red-700 p-1 hover:bg-red-50 dark:hover:bg-red-900 rounded transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setExpanded((prev) => !prev)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
              title="Subtareas"
            >
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Panel expandible de subtareas */}
      {expanded && (
        <div className="border-t border-gray-100 dark:border-gray-700 px-4 pb-4 pt-3">
          <div className="ml-8 space-y-2">
            {/* Lista de subtareas */}
            {task.subtasks?.length === 0 && !addingSubtask && (
              <p className="text-xs text-gray-400 dark:text-gray-500 italic">
                No hay subtareas todavía
              </p>
            )}

            {task.subtasks?.map((subtask) => (
              <div key={subtask._id} className="flex items-center gap-2 group">
                <button
                  onClick={() => toggleSubtask(task._id, subtask._id)}
                  className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${
                    subtask.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 dark:border-gray-500 hover:border-green-500'
                  }`}
                >
                  {subtask.completed && <Check className="w-2.5 h-2.5 text-white" />}
                </button>
                <span className={`text-sm flex-1 ${
                  subtask.completed
                    ? 'line-through text-gray-400 dark:text-gray-500'
                    : 'text-gray-700 dark:text-gray-300'
                }`}>
                  {subtask.title}
                </span>
                <button
                  onClick={() => deleteSubtask(task._id, subtask._id)}
                  className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition p-0.5 rounded"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}

            {/* Input nueva subtarea */}
            {addingSubtask ? (
              <div className="flex items-center gap-2 mt-2">
                <input
                  type="text"
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  placeholder="Nueva subtarea..."
                  className="flex-1 text-sm px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  onClick={handleAddSubtask}
                  disabled={loadingSubtask || !newSubtask.trim()}
                  className="text-xs px-2 py-1 bg-primary text-white rounded hover:opacity-90 disabled:opacity-50 transition"
                >
                  {loadingSubtask ? '...' : 'Agregar'}
                </button>
                <button
                  onClick={() => { setAddingSubtask(false); setNewSubtask(''); }}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAddingSubtask(true)}
                className="flex items-center gap-1 text-xs text-primary hover:text-secondary transition mt-1"
              >
                <Plus className="w-3 h-3" />
                Agregar subtarea
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}