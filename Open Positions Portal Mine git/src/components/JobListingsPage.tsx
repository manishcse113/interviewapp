import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { JobCard } from './JobCard';
import { FilterDrawer } from './FilterDrawer';
import { ApplicationModal } from './ApplicationModal';
import { mockJobs } from '../data/mockJobs';
import type { Job, FilterState } from '../types';

export function JobListingsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    roleType: [],
    experienceLevel: [],
    location: [],
    salaryRange: null,
    interviewAvailable: false,
  });

  // Filter and search logic
  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job) => {
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          job.title.toLowerCase().includes(query) ||
          job.company.toLowerCase().includes(query) ||
          job.skills.some((skill) => skill.toLowerCase().includes(query)) ||
          job.description.toLowerCase().includes(query);
        
        if (!matchesSearch) return false;
      }

      // Role type filter
      if (filters.roleType.length > 0 && !filters.roleType.includes(job.roleType)) {
        return false;
      }

      // Experience level filter
      if (filters.experienceLevel.length > 0 && !filters.experienceLevel.includes(job.experienceLevel)) {
        return false;
      }

      // Location filter
      if (filters.location.length > 0) {
        const locationMatch = filters.location.some(loc => {
          if (loc === 'Remote' && job.location === 'Remote') return true;
          if (loc === 'Onsite' && job.location !== 'Remote') return true;
          return false;
        });
        if (!locationMatch) return false;
      }

      // Salary range filter
      if (filters.salaryRange) {
        const jobMinSalary = job.salaryRange.min;
        if (jobMinSalary < filters.salaryRange.min || jobMinSalary > filters.salaryRange.max) {
          return false;
        }
      }

      // Interview availability filter
      if (filters.interviewAvailable && !job.aiInterviewAvailable) {
        return false;
      }

      return true;
    });
  }, [searchQuery, filters]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.roleType.length > 0) count++;
    if (filters.experienceLevel.length > 0) count++;
    if (filters.location.length > 0) count++;
    if (filters.salaryRange) count++;
    if (filters.interviewAvailable) count++;
    return count;
  }, [filters]);

  const clearFilters = () => {
    setFilters({
      roleType: [],
      experienceLevel: [],
      location: [],
      salaryRange: null,
      interviewAvailable: false,
    });
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className="space-y-4">
            <h1 className="text-gray-900">Browse Open Positions</h1>
            <p className="text-gray-600 max-w-2xl leading-relaxed">
              Apply instantly and interview with AI — no scheduling needed.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-8 flex gap-3">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by job title, company, or skills…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20 focus:border-[#0066FF] transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filters Button */}
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2.5 px-5 py-3.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 hover:shadow-sm transition-all shadow-sm"
            >
              <SlidersHorizontal className="w-5 h-5 text-gray-600" />
              <span className="text-gray-700">Filters</span>
              {activeFilterCount > 0 && (
                <span className="ml-0.5 px-2.5 py-0.5 bg-[#0066FF] text-white text-sm rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Results Count */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-gray-600 text-sm">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'position' : 'positions'} available
          </p>
          {(searchQuery || activeFilterCount > 0) && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors hover:underline underline-offset-2"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Job Listings */}
        {filteredJobs.length > 0 ? (
          <div className="space-y-5">
            {filteredJobs.map((job) => (
              <JobCard 
                key={job.id} 
                job={job} 
                onApplyClick={(job) => {
                  setSelectedJob(job);
                  setIsApplicationOpen(true);
                }}
              />
            ))}
          </div>
        ) : (
          // Empty State
          <div className="text-center py-24">
            <div className="max-w-md mx-auto space-y-4">
              <h3 className="text-gray-800">No roles match your search right now.</h3>
              <p className="text-gray-600 leading-relaxed">
                Try adjusting your filters or search terms to find more opportunities.
              </p>
              <div className="flex gap-3 justify-center pt-6">
                <button
                  onClick={clearFilters}
                  className="px-5 py-2.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                >
                  Clear filters
                </button>
                <button className="px-5 py-2.5 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-lg transition-all shadow-sm hover:shadow">
                  Notify me when roles open
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/80 mt-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-8">
            <div className="space-y-3">
              <p className="text-gray-600 text-sm leading-relaxed">
                AI interviews powered by advanced language models
              </p>
              <p className="text-gray-500 text-sm leading-relaxed">
                Fair, unbiased, and designed to respect your time
              </p>
            </div>
            <div className="flex gap-8 text-sm">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors hover:underline underline-offset-4">
                About our AI interviews
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors hover:underline underline-offset-4">
                How it works
              </a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors hover:underline underline-offset-4">
                Privacy & Fairness
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Filter Drawer */}
      <FilterDrawer
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />

      {/* Application Modal */}
      <ApplicationModal
        isOpen={isApplicationOpen}
        onClose={() => {
          setIsApplicationOpen(false);
          setSelectedJob(null);
        }}
        job={selectedJob}
      />
    </div>
  );
}
