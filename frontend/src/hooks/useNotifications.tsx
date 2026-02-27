import { useEffect } from 'react';
import { differenceInCalendarDays, startOfDay } from 'date-fns';
import type { Task } from '../types';

export function useNotifications(tasks: Task[]) {
  // Pedir permiso al montar
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // Disparar notificaciones del sistema cuando cambian las tareas
  useEffect(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;

    const pending = tasks.filter((t) => !t.completed && t.dueDate);

    pending.forEach((task) => {
      const diff = differenceInCalendarDays(
        startOfDay(new Date(task.dueDate!)),
        startOfDay(new Date())
      );

      if (diff < 0) {
        new Notification('⚠️ Tarea vencida', {
          body: `"${task.title}" venció hace ${Math.abs(diff)} día${Math.abs(diff) > 1 ? 's' : ''}`,
          tag: `overdue-${task._id}`, // evita duplicados
        });
      } else if (diff === 0) {
        new Notification('🔔 Tarea para hoy', {
          body: `"${task.title}" vence hoy`,
          tag: `today-${task._id}`,
        });
      } else if (diff === 1) {
        new Notification('📅 Tarea para mañana', {
          body: `"${task.title}" vence mañana`,
          tag: `tomorrow-${task._id}`,
        });
      }
    });
  }, [tasks]);
}