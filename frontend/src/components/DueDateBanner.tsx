import { AlertTriangle, Clock, Calendar, X } from 'lucide-react';
import { differenceInCalendarDays, startOfDay, format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useState } from 'react';
import type { Task } from '../types';

interface DueDateBannerProps {
  tasks: Task[];
}

type AlertTask = {
  task: Task;
  type: 'overdue' | 'today' | 'tomorrow';
  diff: number;
};

export default function DueDateBanner({ tasks }: DueDateBannerProps) {
  const [dismissed, setDismissed] = useState<string[]>([]);

  const alerts: AlertTask[] = tasks
    .filter((t) => !t.completed && t.dueDate && !dismissed.includes(t._id))
    .reduce<AlertTask[]>((acc, task) => {
      const diff = differenceInCalendarDays(
        startOfDay(new Date(task.dueDate!)),
        startOfDay(new Date())
      );
      if (diff < 0) acc.push({ task, type: 'overdue', diff });
      else if (diff === 0) acc.push({ task, type: 'today', diff });
      else if (diff === 1) acc.push({ task, type: 'tomorrow', diff });
      return acc;
    }, [])
    .sort((a, b) => a.diff - b.diff);

  if (alerts.length === 0) return null;

  const config = {
    overdue: {
      bg: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
      icon: AlertTriangle,
      iconColor: 'text-red-500',
      label: (diff: number) => `Venció hace ${Math.abs(diff)} día${Math.abs(diff) > 1 ? 's' : ''}`,
      badge: 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300',
    },
    today: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
      icon: Clock,
      iconColor: 'text-yellow-500',
      label: () => 'Vence hoy',
      badge: 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300',
    },
    tomorrow: {
      bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
      icon: Calendar,
      iconColor: 'text-blue-500',
      label: () => 'Vence mañana',
      badge: 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300',
    },
  };

  return (
    <div className="space-y-2 mb-6">
      {alerts.map(({ task, type, diff }) => {
        const { bg, icon: Icon, iconColor, label, badge } = config[type];
        return (
          <div key={task._id} className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${bg}`}>
            <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <span className="font-medium text-gray-800 dark:text-white truncate block">
                {task.title}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${badge}`}>
                {label(diff)}
                {task.dueDate && (
                  <span className="ml-1 opacity-70">
                    · {format(new Date(task.dueDate), 'dd MMM', { locale: es })}
                  </span>
                )}
              </span>
            </div>
            <button
              onClick={() => setDismissed((prev) => [...prev, task._id])}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}