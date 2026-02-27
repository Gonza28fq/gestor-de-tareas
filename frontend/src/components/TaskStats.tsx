import { CheckCircle, Clock, AlertTriangle, ListTodo } from 'lucide-react';
import type { Task } from '../types';

interface TaskStatsProps {
  tasks: Task[];
}

export default function TaskStats({ tasks }: TaskStatsProps) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.filter((t) => !t.completed).length;
  const highPriority = tasks.filter((t) => t.priority === 'high' && !t.completed).length;

  const stats = [
    {
      label: 'Total',
      value: total,
      icon: ListTodo,
      color: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
      border: 'border-blue-200 dark:border-blue-800',
    },
    {
      label: 'Completadas',
      value: completed,
      icon: CheckCircle,
      color: 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400',
      border: 'border-green-200 dark:border-green-800',
    },
    {
      label: 'Pendientes',
      value: pending,
      icon: Clock,
      color: 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
      border: 'border-yellow-200 dark:border-yellow-800',
    },
    {
      label: 'Alta prioridad',
      value: highPriority,
      icon: AlertTriangle,
      color: 'bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400',
      border: 'border-red-200 dark:border-red-800',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon, color, border }) => (
        <div
          key={label}
          className={`bg-[#c5bdf8] dark:bg-gray-800 rounded-xl border ${border} p-4 flex items-center gap-4 shadow-sm`}
        >
          <div className={`p-3 rounded-lg ${color}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}