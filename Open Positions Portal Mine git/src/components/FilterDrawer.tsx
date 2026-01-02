import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import type { FilterState } from '../types';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FilterDrawer({ isOpen, onClose, filters, onFiltersChange }: FilterDrawerProps) {
  const roleTypes = ['Engineering', 'Design', 'Product', 'Marketing', 'Sales', 'Operations'];
  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior', 'Lead', 'Executive'];
  const locations = ['Remote', 'Onsite'];

  const toggleArrayFilter = (key: keyof FilterState, value: string) => {
    const currentArray = filters[key] as string[];
    const newArray = currentArray.includes(value)
      ? currentArray.filter((item) => item !== value)
      : [...currentArray, value];
    onFiltersChange({ ...filters, [key]: newArray });
  };

  const handleSalaryChange = (min: number, max: number) => {
    onFiltersChange({ ...filters, salaryRange: { min, max } });
  };

  const clearSalaryFilter = () => {
    onFiltersChange({ ...filters, salaryRange: null });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[420px] bg-white border-l border-gray-200/80 z-50 overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200/80 p-8 flex items-center justify-between shadow-sm">
              <h2 className="text-gray-900">Filters</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Filter Content */}
            <div className="p-8 space-y-10">
              {/* Role Type */}
              <div>
                <h3 className="text-gray-900 mb-5">Role Type</h3>
                <div className="space-y-2.5">
                  {roleTypes.map((type) => (
                    <label
                      key={type}
                      className="flex items-center gap-3.5 p-3.5 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.roleType.includes(type)}
                        onChange={() => toggleArrayFilter('roleType', type)}
                        className="w-4 h-4 rounded border-gray-300 bg-white checked:bg-[#0066FF] checked:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div>
                <h3 className="text-gray-900 mb-5">Experience Level</h3>
                <div className="space-y-2.5">
                  {experienceLevels.map((level) => (
                    <label
                      key={level}
                      className="flex items-center gap-3.5 p-3.5 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.experienceLevel.includes(level)}
                        onChange={() => toggleArrayFilter('experienceLevel', level)}
                        className="w-4 h-4 rounded border-gray-300 bg-white checked:bg-[#0066FF] checked:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-gray-900 mb-5">Location</h3>
                <div className="space-y-2.5">
                  {locations.map((location) => (
                    <label
                      key={location}
                      className="flex items-center gap-3.5 p-3.5 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.location.includes(location)}
                        onChange={() => toggleArrayFilter('location', location)}
                        className="w-4 h-4 rounded border-gray-300 bg-white checked:bg-[#0066FF] checked:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                      />
                      <span className="text-gray-700 group-hover:text-gray-900 transition-colors">{location}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Salary Range */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-gray-900">Salary Range</h3>
                  {filters.salaryRange && (
                    <button
                      onClick={clearSalaryFilter}
                      className="text-sm text-gray-600 hover:text-gray-900 transition-colors hover:underline underline-offset-2"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <div className="space-y-3">
                  <button
                    onClick={() => handleSalaryChange(0, 80000)}
                    className={`w-full p-4 rounded-xl border transition-all shadow-sm ${
                      filters.salaryRange?.min === 0 && filters.salaryRange?.max === 80000
                        ? 'bg-[#0066FF]/5 border-[#0066FF] text-[#0066FF] shadow-[#0066FF]/10'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    $0 - $80k
                  </button>
                  <button
                    onClick={() => handleSalaryChange(80000, 120000)}
                    className={`w-full p-4 rounded-xl border transition-all shadow-sm ${
                      filters.salaryRange?.min === 80000 && filters.salaryRange?.max === 120000
                        ? 'bg-[#0066FF]/5 border-[#0066FF] text-[#0066FF] shadow-[#0066FF]/10'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    $80k - $120k
                  </button>
                  <button
                    onClick={() => handleSalaryChange(120000, 160000)}
                    className={`w-full p-4 rounded-xl border transition-all shadow-sm ${
                      filters.salaryRange?.min === 120000 && filters.salaryRange?.max === 160000
                        ? 'bg-[#0066FF]/5 border-[#0066FF] text-[#0066FF] shadow-[#0066FF]/10'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    $120k - $160k
                  </button>
                  <button
                    onClick={() => handleSalaryChange(160000, 300000)}
                    className={`w-full p-4 rounded-xl border transition-all shadow-sm ${
                      filters.salaryRange?.min === 160000 && filters.salaryRange?.max === 300000
                        ? 'bg-[#0066FF]/5 border-[#0066FF] text-[#0066FF] shadow-[#0066FF]/10'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    $160k+
                  </button>
                </div>
              </div>

              {/* AI Interview Available */}
              <div>
                <label className="flex items-start gap-3.5 p-4 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors group">
                  <input
                    type="checkbox"
                    checked={filters.interviewAvailable}
                    onChange={(e) =>
                      onFiltersChange({ ...filters, interviewAvailable: e.target.checked })
                    }
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 bg-white checked:bg-[#0066FF] checked:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/20 transition-all"
                  />
                  <div>
                    <p className="text-gray-700 group-hover:text-gray-900 transition-colors">AI Interview Available</p>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">Show only roles with instant interviews</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200/80 p-8 shadow-lg">
              <button
                onClick={onClose}
                className="w-full px-6 py-3.5 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20 active:scale-[0.98]"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}