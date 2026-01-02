import { X } from 'lucide-react';
import type { CandidateFilterState, CandidateStatus, InterviewType } from '../../types/admin';

interface CandidateFiltersBarProps {
  filters: CandidateFilterState;
  onFiltersChange: (filters: CandidateFilterState) => void;
}

export function CandidateFiltersBar({ filters, onFiltersChange }: CandidateFiltersBarProps) {
  const jobTitles = ['Senior Frontend Engineer', 'Product Manager', 'Data Scientist', 'UX Designer', 'DevOps Engineer', 'Marketing Manager', 'Sales Executive', 'Backend Engineer'];
  const departments = ['Engineering', 'Product', 'Data', 'Design', 'Marketing', 'Sales'];
  const statuses: CandidateStatus[] = ['Applied', 'Screening', 'Interview', 'Shortlisted', 'Rejected', 'Hired'];
  const interviewTypes: InterviewType[] = ['AI', 'Hybrid', 'Human'];

  const handleClearAll = () => {
    onFiltersChange({
      search: '',
      jobTitle: [],
      department: [],
      status: [],
      interviewType: [],
      matchScoreRange: null,
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.jobTitle.length > 0 ||
    filters.department.length > 0 ||
    filters.status.length > 0 ||
    filters.interviewType.length > 0 ||
    filters.matchScoreRange;

  const toggleArrayFilter = <T,>(key: keyof CandidateFilterState, value: T) => {
    const currentArray = filters[key] as T[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value];
    onFiltersChange({ ...filters, [key]: newArray });
  };

  return (
    <div className="bg-gradient-to-r from-white via-blue-50/30 to-purple-50/30 border border-gray-200 rounded-xl px-6 py-4 space-y-3 mb-4 shadow-sm">
      {/* Filters Row */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Search */}
        <input
          type="text"
          placeholder="Search name, email, ID..."
          value={filters.search}
          onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
          className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all w-52 shadow-sm"
        />

        {/* Job Title */}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value && !filters.jobTitle.includes(e.target.value)) {
              onFiltersChange({ ...filters, jobTitle: [...filters.jobTitle, e.target.value] });
            }
          }}
          className="px-3 py-2 pr-8 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all appearance-none cursor-pointer w-40 shadow-sm"
        >
          <option value="">Job Title</option>
          {jobTitles.map((title) => (
            <option key={title} value={title}>
              {title}
            </option>
          ))}
        </select>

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

        {/* Status */}
        <select
          value=""
          onChange={(e) => {
            if (e.target.value && !filters.status.includes(e.target.value as CandidateStatus)) {
              onFiltersChange({
                ...filters,
                status: [...filters.status, e.target.value as CandidateStatus],
              });
            }
          }}
          className="px-3 py-2 pr-8 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all appearance-none cursor-pointer w-32 shadow-sm"
        >
          <option value="">Status</option>
          {statuses.map((status) => (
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

        {/* Match Score Range */}
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Min %"
            value={filters.matchScoreRange?.min || ''}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                matchScoreRange: {
                  min: e.target.value ? Number(e.target.value) : 0,
                  max: filters.matchScoreRange?.max || 100,
                },
              })
            }
            className="px-2 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all w-20 shadow-sm"
          />
          <span className="text-xs text-gray-500">-</span>
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Max %"
            value={filters.matchScoreRange?.max || ''}
            onChange={(e) =>
              onFiltersChange({
                ...filters,
                matchScoreRange: {
                  min: filters.matchScoreRange?.min || 0,
                  max: e.target.value ? Number(e.target.value) : 100,
                },
              })
            }
            className="px-2 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] transition-all w-20 shadow-sm"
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
          {filters.jobTitle.map((title) => (
            <span
              key={title}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-md text-xs font-medium shadow-sm"
            >
              {title}
              <button
                onClick={() => toggleArrayFilter('jobTitle', title)}
                className="hover:text-blue-900"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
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
          {filters.status.map((status) => (
            <span
              key={status}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 rounded-md text-xs font-medium shadow-sm"
            >
              {status}
              <button
                onClick={() => toggleArrayFilter('status', status)}
                className="hover:text-orange-900"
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
