import { Filter, X } from 'lucide-react';

interface TaskFiltersProps {
  filters: {
    completed?: boolean;
    category?: string;
    priority?: string;
  };
  onFilterChange: (filters: any) => void;
}

export default function TaskFilters({ filters, onFilterChange }: TaskFiltersProps) {
  const hasActiveFilters = filters.completed !== undefined || filters.category || filters.priority;

  const clearFilters = () => onFilterChange({});

  return (
    <div className="bg-[#c5bdf8] dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-purple-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="font-semibold text-gray-800 dark:text-white">Filtros</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-red-600 hover:text-red-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            Limpiar
          </button>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Estado</label>
          <div className="space-y-2">
            {[
              { label: 'Todas', value: undefined },
              { label: 'Pendientes', value: false },
              { label: 'Completadas', value: true },
            ].map(({ label, value }) => (
              <label key={label} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="completed"
                  checked={filters.completed === value}
                  onChange={() => onFilterChange({ ...filters, completed: value })}
                  className="text-primary focus:ring-primary"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Prioridad</label>
          <select
            value={filters.priority || ''}
            onChange={(e) => onFilterChange({ ...filters, priority: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          >
            <option value="">Todas</option>
            <option value="low">Baja</option>
            <option value="medium">Media</option>
            <option value="high">Alta</option>
          </select>
        </div>
      </div>
    </div>
  );
}