import { X } from 'lucide-react';
import type { FilterState, InterviewStatus, InterviewType } from '../../types/admin';

interface FiltersBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FiltersBar({ filters, onFiltersChange }: FiltersBarProps) {
  const departments = ['Engineering', 'Product', 'Data', 'Design', 'Marketing', 'Sales'];
  const interviewStatuses: InterviewStatus[] = ['Not Started', 'In Progress', 'Completed'];
  const interviewTypes: InterviewType[] = ['AI', 'Hybrid', 'Human'];

  const handleClearAll = () => {
    onFiltersChange({
      jobTitle: '',
      department: [],
      interviewStatus: [],
      dateRange: null,
      interviewType: [],
    });
  };

  const hasActiveFilters =
    filters.jobTitle ||
    filters.department.length > 0 ||
    filters.interviewStatus.length > 0 ||
    filters.dateRange ||
    filters.interviewType.length > 0;

  const toggleArrayFilter = <T,>(key: keyof FilterState, value: T) => {
    const currentArray = filters[key] as T[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value];
    onFiltersChange({ ...filters, [key]: newArray });
  };

  return (
    <div className="bg-gradient-to-r from-white via-blue-50/30 to-purple-50/30 border-b border-gray-200 px-6 py-4 space-y-3">
      {/* Filters Row */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Job Title Search */}
        <input
          type="text"
          placeholder="Search job title..."
          value={filters.jobTitle}
          onChange={(e) => onFiltersChange({ ...filters, jobTitle: e.target.value })}
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all w-48 shadow-sm"
        />

        {/* Department */}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value && !filters.department.includes(e.target.value)) {
              onFiltersChange({ ...filters, department: [...filters.department, e.target.value] });
            }
          }}
          className="px-3 py-2 pr-8 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all appearance-none cursor-pointer w-36 shadow-sm"
        >
          <option value="">Department</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        {/* Interview Status */}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value && !filters.interviewStatus.includes(e.target.value as InterviewStatus)) {
              onFiltersChange({
                ...filters,
                interviewStatus: [...filters.interviewStatus, e.target.value as InterviewStatus],
              });
            }
          }}
          className="px-3 py-2 pr-8 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all appearance-none cursor-pointer w-32 shadow-sm"
        >
          <option value="">Status</option>
          {interviewStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        {/* Interview Type */}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value && !filters.interviewType.includes(e.target.value as InterviewType)) {
              onFiltersChange({
                ...filters,
                interviewType: [...filters.interviewType, e.target.value as InterviewType],
              });
            }
          }}
          className="px-3 py-2 pr-8 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all appearance-none cursor-pointer w-28 shadow-sm"
        >
          <option value="">Type</option>
          {interviewTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>

        {/* Date Range */}
        <div className="flex items-center gap-1.5">
          <input
            type="date"
            value={filters.dateRange?.from || ''}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                dateRange: { from: e.target.value, to: filters.dateRange?.to || '' },
              })
            }
            className="px-2 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all w-32 shadow-sm"
          />
          <span className="text-xs text-gray-500">-</span>
          <input
            type="date"
            value={filters.dateRange?.to || ''}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                dateRange: { from: filters.dateRange?.from || '', to: e.target.value },
              })
            }
            className="px-2 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all w-32 shadow-sm"
          />
        </div>

        {/* Clear All */}
        {hasActiveFilters && (
          <button
            onClick={handleClearAll}
            className="px-3 py-2 text-sm text-[#2465E8] hover:text-white hover:bg-[#2465E8] rounded-lg transition-all flex items-center gap-1.5 border border-[#2465E8]/20 hover:border-[#2465E8]"
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        )}
      </div>

      {/* Active Filters Pills */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 flex-wrap">
          {filters.department.map((dept) => (
            <span
              key={dept}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-md text-xs font-medium shadow-sm"
            >
              {dept}
              <button
                onClick={() => toggleArrayFilter('department', dept)}
                className="hover:text-purple-900"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.interviewStatus.map((status) => (
            <span
              key={status}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-md text-xs font-medium shadow-sm"
            >
              {status}
              <button
                onClick={() => toggleArrayFilter('interviewStatus', status)}
                className="hover:text-blue-900"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          {filters.interviewType.map((type) => (
            <span
              key={type}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-md text-xs font-medium shadow-sm"
            >
              {type}
              <button
                onClick={() => toggleArrayFilter('interviewType', type)}
                className="hover:text-emerald-900"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}