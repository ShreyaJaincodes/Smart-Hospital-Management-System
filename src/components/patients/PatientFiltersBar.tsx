import { HiOutlineSearch, HiOutlineSortAscending } from 'react-icons/hi';
import { DEPARTMENTS, PRIORITIES, STATUSES } from '../../utils/constants';
import type { PatientFilters, SortField, SortOrder } from '../../types';
import { Select } from '../ui/Select';

interface PatientFiltersBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  filters: PatientFilters;
  onFilterChange: (filters: PatientFilters) => void;
  sortField: SortField;
  sortOrder: SortOrder;
  onSortChange: (field: SortField, order: SortOrder) => void;
}

export function PatientFiltersBar({
  search,
  onSearchChange,
  filters,
  onFilterChange,
  sortField,
  sortOrder,
  onSortChange,
}: PatientFiltersBarProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <HiOutlineSearch className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, phone, or email..."
          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Select
          value={filters.department}
          onChange={(e) => onFilterChange({ ...filters, department: e.target.value })}
          placeholder="All Departments"
          options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
        />
        <Select
          value={filters.priority}
          onChange={(e) => onFilterChange({ ...filters, priority: e.target.value })}
          placeholder="All Priorities"
          options={PRIORITIES.map((p) => ({ value: p, label: p.charAt(0).toUpperCase() + p.slice(1) }))}
        />
        <Select
          value={filters.status}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
          placeholder="All Statuses"
          options={STATUSES.map((s) => ({
            value: s,
            label: s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' '),
          }))}
        />
        <Select
          value={filters.gender}
          onChange={(e) => onFilterChange({ ...filters, gender: e.target.value })}
          placeholder="All Genders"
          options={[
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'other', label: 'Other' },
          ]}
        />
        <Select
          value={sortField}
          onChange={(e) => onSortChange(e.target.value as SortField, sortOrder)}
          options={[
            { value: 'name', label: 'Sort: Name' },
            { value: 'age', label: 'Sort: Age' },
            { value: 'created_at', label: 'Sort: Date Added' },
            { value: 'priority', label: 'Sort: Priority' },
          ]}
        />
        <button
          onClick={() => onSortChange(sortField, sortOrder === 'asc' ? 'desc' : 'asc')}
          className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          <HiOutlineSortAscending className={`h-4 w-4 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
          {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
        </button>
      </div>
    </div>
  );
}
