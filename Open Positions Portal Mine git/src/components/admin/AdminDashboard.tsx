import { useState, useMemo } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { DashboardOverview } from './DashboardOverview';
import { FiltersBar } from './FiltersBar';
import { JobsTable } from './JobsTable';
import { JobDetailDrawer } from './JobDetailDrawer';
import { AddJobDrawer } from './AddJobDrawer';
import { EditJobDrawer } from './EditJobDrawer';
import { CandidatesView } from './CandidatesView';
import { AnalyticsView } from './AnalyticsView';
import { mockAdminJobs } from '../../data/mockAdminData';
import { Briefcase, Users, UserCheck, TrendingUp } from 'lucide-react';
import type { AdminJob, FilterState } from '../../types/admin';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedJob, setSelectedJob] = useState<AdminJob | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAddJobDrawerOpen, setIsAddJobDrawerOpen] = useState(false);
  const [isEditJobDrawerOpen, setIsEditJobDrawerOpen] = useState(false);
  const [jobs, setJobs] = useState<AdminJob[]>(mockAdminJobs);
  const [filters, setFilters] = useState<FilterState>({
    jobTitle: '',
    department: [],
    interviewStatus: [],
    dateRange: null,
    interviewType: [],
  });

  // Filter jobs based on active filters
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Job title search
      if (filters.jobTitle && !job.jobTitle.toLowerCase().includes(filters.jobTitle.toLowerCase())) {
        return false;
      }

      // Department filter
      if (filters.department.length > 0 && !filters.department.includes(job.department)) {
        return false;
      }

      // Interview status filter
      if (filters.interviewStatus.length > 0 && !filters.interviewStatus.includes(job.interviewStatus)) {
        return false;
      }

      // Interview type filter
      if (filters.interviewType.length > 0 && !filters.interviewType.includes(job.interviewType)) {
        return false;
      }

      // Date range filter
      if (filters.dateRange) {
        const jobDate = new Date(job.createdDate);
        if (filters.dateRange.from) {
          const fromDate = new Date(filters.dateRange.from);
          if (jobDate < fromDate) return false;
        }
        if (filters.dateRange.to) {
          const toDate = new Date(filters.dateRange.to);
          if (jobDate > toDate) return false;
        }
      }

      return true;
    });
  }, [jobs, filters]);

  const handleJobClick = (job: AdminJob) => {
    setSelectedJob(job);
    setIsDrawerOpen(true);
  };

  const handleEditJob = (job: AdminJob) => {
    // Open drawer in edit mode
    setSelectedJob(job);
    setIsEditJobDrawerOpen(true);
  };

  const handleDeleteJob = (jobId: string) => {
    // Remove job from list
    setJobs(jobs.filter(job => job.id !== jobId));
    
    // Close drawer if deleted job was open
    if (selectedJob?.id === jobId) {
      setIsDrawerOpen(false);
      setSelectedJob(null);
    }
    
    // Show success message
    const deletedJob = jobs.find(job => job.id === jobId);
    alert(`Job "${deletedJob?.jobTitle}" has been deleted successfully!\n\nIn production, this would:\n- Remove the job from the database\n- Notify affected candidates\n- Archive all related data`);
  };

  const handleAddJob = (newJob: AdminJob) => {
    // Add the new job to the beginning of the list
    setJobs([newJob, ...jobs]);
  };

  const handleUpdateJob = (updatedJob: AdminJob) => {
    // Update the job in the list
    setJobs(jobs.map(job => job.id === updatedJob.id ? updatedJob : job));
    
    // Update selected job if it's currently open in detail drawer
    if (selectedJob?.id === updatedJob.id) {
      setSelectedJob(updatedJob);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header />

        {activeTab === 'dashboard' && (
          <div className="flex-1 overflow-auto p-6">
            <DashboardOverview />
          </div>
        )}

        {activeTab === 'jobs' && (
          <>
            {/* Filters */}
            <FiltersBar filters={filters} onFiltersChange={setFilters} />

            {/* Content Area */}
            <div className="flex-1 overflow-auto p-6">
              <div className="max-w-full">
                {/* Page Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h1 className="text-gray-900">Jobs Management</h1>
                      <p className="text-gray-600">
                        Manage job postings, track applicants, and monitor interview progress
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        setIsAddJobDrawerOpen(true);
                      }}
                      className="px-5 py-2.5 bg-gradient-to-r from-[#2465E8] to-[#8B5CF6] hover:from-[#1a4fc4] hover:to-[#7C3AED] text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                    >
                      <Briefcase className="w-4 h-4" />
                      Add New Job
                    </button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-4 gap-4 mb-6">
                  <div className="bg-gradient-to-br from-[#2465E8] to-[#1a4fc4] p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm text-white/80">Total Jobs</p>
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-3xl text-white font-bold">{jobs.length}</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm text-white/80">Applicants</p>
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-3xl text-white font-bold">
                      {jobs.reduce((sum, job) => sum + job.applicantsCount, 0)}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm text-white/80">Shortlisted</p>
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <UserCheck className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-3xl text-white font-bold">
                      {jobs.reduce((sum, job) => sum + job.shortlistedCount, 0)}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-5 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm text-white/80">Pass Rate</p>
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <p className="text-3xl text-white font-bold">
                      {Math.round(
                        (jobs.reduce((sum, job) => sum + job.shortlistedCount, 0) /
                          jobs.reduce((sum, job) => sum + job.applicantsCount, 0)) *
                          100
                      )}
                      %
                    </p>
                  </div>
                </div>

                {/* Jobs Table */}
                <JobsTable jobs={filteredJobs} onJobClick={handleJobClick} onEditJob={handleEditJob} onDeleteJob={handleDeleteJob} />
              </div>
            </div>
          </>
        )}

        {activeTab === 'candidates' && (
          <div className="flex-1 overflow-auto p-6">
            <CandidatesView />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="flex-1 overflow-hidden">
            <AnalyticsView />
          </div>
        )}
      </div>

      {/* Job Detail Drawer */}
      {activeTab === 'jobs' && (
        <JobDetailDrawer
          job={selectedJob}
          isOpen={isDrawerOpen}
          onClose={() => {
            setIsDrawerOpen(false);
            setSelectedJob(null);
          }}
        />
      )}

      {/* Add Job Drawer */}
      {activeTab === 'jobs' && (
        <AddJobDrawer
          isOpen={isAddJobDrawerOpen}
          onClose={() => {
            setIsAddJobDrawerOpen(false);
          }}
          onAddJob={handleAddJob}
        />
      )}

      {/* Edit Job Drawer */}
      {activeTab === 'jobs' && (
        <EditJobDrawer
          job={selectedJob}
          isOpen={isEditJobDrawerOpen}
          onClose={() => {
            setIsEditJobDrawerOpen(false);
            setSelectedJob(null);
          }}
          onUpdateJob={handleUpdateJob}
        />
      )}
    </div>
  );
}