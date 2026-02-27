import { useState } from 'react';
import { Moon, Sun, Plus, LogOut } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { useTasks } from '../contexts/TaskContext';
import { useAuth } from '../contexts/AuthContext';
import SortableTaskCard from '../components/SortableTaskCard';
import TaskForm from '../components/TaskForm';
import TaskFilters from '../components/TaskFilters';
import TaskStats from '../components/TaskStats';
import TaskSearch from '../components/TaskSearch';
import DueDateBanner from '../components/DueDateBanner';
import { useNotifications } from '../hooks/useNotifications';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import type { Task } from '../types';

export default function DashboardPage() {
  const { tasks, loading, filters, setFilters, createTask, updateTask, deleteTask, reorderTasks } = useTasks();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useNotifications(tasks);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = tasks.findIndex((t) => t._id === active.id);
    const newIndex = tasks.findIndex((t) => t._id === over.id);
    reorderTasks(arrayMove(tasks, oldIndex, newIndex));
  };

  const handleToggle = async (id: string) => {
    const task = tasks.find((t) => t._id === id);
    if (!task) return;
    await updateTask(id, { completed: !task.completed });
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Eliminar esta tarea?')) return;
    await deleteTask(id);
  };

  const handleFormSubmit = async (taskData: Partial<Task>) => {
    if (editingTask) {
      await updateTask(editingTask._id, taskData);
    } else {
      await createTask(taskData);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setEditingTask(null);
  };

  const today = format(new Date(), "EEEE d 'de' MMMM", { locale: es });
  const pendingCount = tasks.filter((t) => !t.completed).length;

  const filteredTasks = searchQuery.trim()
    ? tasks.filter((t) => {
        const q = searchQuery.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.category?.toLowerCase().includes(q)
        );
      })
    : tasks;

  return (
    <div className="min-h-screen bg-[#9992c5] dark:bg-gray-950 transition-colors duration-300">

      {/* Navbar */}
      <nav className="bg-[#c5bdf8] dark:bg-gray-900 backdrop-blur-sm border-b border-purple-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-sm">T</span>
            </div>
            <span className="text-lg font-bold text-gray-800 dark:text-white tracking-tight">
              Task<span className="text-primary">Manager</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-sm text-gray-500 dark:text-gray-400 mr-2">
              Hola, <span className="font-semibold text-gray-700 dark:text-gray-200">{user?.name}</span>
            </span>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-purple-50 dark:bg-gray-800 text-gray-500 dark:text-yellow-400 hover:bg-purple-100 dark:hover:bg-gray-700 transition-all"
              title={isDark ? 'Modo claro' : 'Modo oscuro'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all font-medium"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:block">Salir</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Header */}
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-white/90 capitalize mb-1">{today}</p>
            <h1 className="text-3xl font-bold text-white dark:text-white">Mis tareas</h1>
            <p className="text-white/70 dark:text-gray-400 mt-1 text-sm">
              {pendingCount === 0
                ? '🎉 ¡No tenés tareas pendientes!'
                : `Tenés ${pendingCount} tarea${pendingCount > 1 ? 's' : ''} pendiente${pendingCount > 1 ? 's' : ''}`}
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary to-secondary text-white rounded-xl shadow-md hover:shadow-lg hover:opacity-90 transition-all text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Nueva tarea
          </button>
        </div>

        {/* Banners */}
        <DueDateBanner tasks={tasks} />

        {/* Stats */}
        <div className="mb-8">
          <TaskStats tasks={tasks} />
        </div>

        {/* Layout */}
        <div className="flex gap-6">
          <aside className="w-60 flex-shrink-0 hidden md:block">
            <TaskFilters filters={filters} onFilterChange={setFilters} />
          </aside>

          <main className="flex-1 min-w-0">
            {/* Búsqueda */}
            <TaskSearch value={searchQuery} onChange={setSearchQuery} />

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary border-t-transparent" />
                <p className="text-sm text-gray-400 dark:text-gray-500">Cargando tareas...</p>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-6xl mb-4">{searchQuery ? '🔍' : '📭'}</div>
                <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                  {searchQuery ? 'No se encontraron tareas' : 'No hay tareas todavía'}
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1 mb-6">
                  {searchQuery
                    ? `No hay resultados para "${searchQuery}"`
                    : 'Creá tu primera tarea para empezar'}
                </p>
                {!searchQuery && (
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl text-sm font-medium hover:opacity-90 transition"
                  >
                    <Plus className="w-4 h-4" />
                    Crear tarea
                  </button>
                )}
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={filteredTasks.map((t) => t._id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-3">
                    {filteredTasks.map((task) => (
                      <SortableTaskCard
                        key={task._id}
                        task={task}
                        onToggle={handleToggle}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </main>
        </div>
      </div>

      {/* Botón flotante — solo mobile */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="sm:hidden fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-primary to-secondary text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center justify-center z-40"
        title="Nueva tarea"
      >
        <Plus className="w-6 h-6" />
      </button>

      <TaskForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        task={editingTask}
      />
    </div>
  );
}