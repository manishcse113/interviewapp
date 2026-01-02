import { useState, useMemo } from 'react';
import { CandidatesTable } from './CandidatesTable';
import { CandidateFiltersBar } from './CandidateFiltersBar';
import { CandidateDetailDrawer } from './CandidateDetailDrawer';
import { mockCandidates } from '../../data/mockAdminData';
import { Users, UserCheck, UserX, Clock } from 'lucide-react';
import type { Candidate, CandidateFilterState } from '../../types/admin';

export function CandidatesView() {
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState<CandidateFilterState>({
    search: '',
    jobTitle: [],
    department: [],
    status: [],
    interviewType: [],
    matchScoreRange: null,
  });

  // Filter candidates based on active filters
  const filteredCandidates = useMemo(() => {
    return mockCandidates.filter((candidate) => {
      // Search filter
      if (
        filters.search &&
        !candidate.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !candidate.email.toLowerCase().includes(filters.search.toLowerCase()) &&
        !candidate.candidateId.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Job title filter
      if (filters.jobTitle.length > 0 && !filters.jobTitle.includes(candidate.jobTitle)) {
        return false;
      }

      // Department filter
      if (filters.department.length > 0 && !filters.department.includes(candidate.department)) {
        return false;
      }

      // Status filter
      if (filters.status.length > 0 && !filters.status.includes(candidate.status)) {
        return false;
      }

      // Interview type filter
      if (filters.interviewType.length > 0 && !filters.interviewType.includes(candidate.interviewType)) {
        return false;
      }

      // Match score range filter
      if (filters.matchScoreRange) {
        if (candidate.matchScore < filters.matchScoreRange.min || candidate.matchScore > filters.matchScoreRange.max) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  const handleCandidateClick = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setIsDrawerOpen(true);
  };

  // Calculate stats
  const totalCandidates = mockCandidates.length;
  const shortlistedCount = mockCandidates.filter((c) => c.status === 'Shortlisted').length;
  const interviewingCount = mockCandidates.filter((c) => c.status === 'Interview').length;
  const hiredCount = mockCandidates.filter((c) => c.status === 'Hired').length;

  return (
    <>
      <div className="max-w-full">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Candidates Management</h1>
          <p className="text-gray-600">
            Track and manage all candidate applications, interviews, and hiring progress
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-[#2465E8] to-[#1a4fc4] p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/80">Total Candidates</p>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl text-white font-bold">{totalCandidates}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/80">Interviewing</p>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl text-white font-bold">{interviewingCount}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/80">Shortlisted</p>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl text-white font-bold">{shortlistedCount}</p>
          </div>
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/80">Hired</p>
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl text-white font-bold">{hiredCount}</p>
          </div>
        </div>

        {/* Filters */}
        <CandidateFiltersBar filters={filters} onFiltersChange={setFilters} />

        {/* Candidates Table */}
        <CandidatesTable candidates={filteredCandidates} onCandidateClick={handleCandidateClick} />
      </div>

      {/* Candidate Detail Drawer */}
      <CandidateDetailDrawer
        candidate={selectedCandidate}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedCandidate(null);
        }}
      />
    </>
  );
}
