import { useState } from 'react';
import { MoreVertical, Edit, Pause, Trash2, Eye } from 'lucide-react';
import type { AdminJob, InterviewType, InterviewStatus } from '../../types/admin';

interface JobsTableProps {
  jobs: AdminJob[];
  onJobClick: (job: AdminJob) => void;
  onEditJob?: (job: AdminJob) => void;
  onDeleteJob?: (jobId: string) => void;
}

export function JobsTable({ jobs, onJobClick, onEditJob, onDeleteJob }: JobsTableProps) {
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const totalPages = Math.ceil(jobs.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentJobs = jobs.slice(startIndex, endIndex);

  const handleSelectAll = () => {
    if (selectedJobs.length === currentJobs.length) {
      setSelectedJobs([]);
    } else {
      setSelectedJobs(currentJobs.map((job) => job.id));
    }
  };

  const handleSelectJob = (jobId: string) => {
    if (selectedJobs.includes(jobId)) {
      setSelectedJobs(selectedJobs.filter((id) => id !== jobId));
    } else {
      setSelectedJobs([...selectedJobs, jobId]);
    }
  };

  const getStatusColor = (status: InterviewStatus) => {
    switch (status) {
      case 'Not Started':
        return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 border-gray-300';
      case 'In Progress':
        return 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-blue-300';
      case 'Completed':
        return 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border-emerald-300';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getInterviewTypeColor = (type: InterviewType) => {
    switch (type) {
      case 'AI':
        return 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-300';
      case 'Hybrid':
        return 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 border-orange-300';
      case 'Human':
        return 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border-emerald-300';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-4">
      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-lg">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 via-blue-50/50 to-purple-50/50 border-b border-gray-200">
              <th className="w-10 px-3 py-3">
                <input
                  type="checkbox"
                  checked={selectedJobs.length === currentJobs.length && currentJobs.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-gray-300 text-[#2465E8] focus:ring-[#2465E8]/30"
                />
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Job ID
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Job Title
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Department
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Type
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Applicants
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Status
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Shortlisted
              </th>
              <th className="w-24 px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentJobs.map((job) => (
              <tr
                key={job.id}
                onClick={() => onJobClick(job)}
                className="hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 cursor-pointer transition-all"
              >
                <td
                  className="px-3 py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={selectedJobs.includes(job.id)}
                    onChange={() => handleSelectJob(job.id)}
                    className="w-4 h-4 rounded border-gray-300 text-[#2465E8] focus:ring-[#2465E8]/30"
                  />
                </td>
                <td className="px-3 py-3 text-sm text-gray-600 whitespace-nowrap font-medium">{job.jobId}</td>
                <td className="px-3 py-3 text-sm text-gray-900 font-medium">{job.jobTitle}</td>
                <td className="px-3 py-3 text-sm text-gray-600">{job.department}</td>
                <td className="px-3 py-3">
                  <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs border font-medium shadow-sm ${getInterviewTypeColor(job.interviewType)}`}>
                    {job.interviewType}
                  </span>
                </td>
                <td className="px-3 py-3 text-sm text-gray-900 text-center font-semibold">{job.applicantsCount}</td>
                <td className="px-3 py-3">
                  <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs border whitespace-nowrap font-medium shadow-sm ${getStatusColor(job.interviewStatus)}`}>
                    {job.interviewStatus}
                  </span>
                </td>
                <td className="px-3 py-3 text-sm text-gray-900 text-center font-semibold">{job.shortlistedCount}</td>
                <td
                  className="px-3 py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-0.5">
                    <button
                      onClick={() => onJobClick(job)}
                      className="p-1.5 hover:bg-blue-100 rounded transition-colors group"
                      title="View"
                    >
                      <Eye className="w-4 h-4 text-gray-600 group-hover:text-[#2465E8]" />
                    </button>
                    <button
                      className="p-1.5 hover:bg-purple-100 rounded transition-colors group"
                      title="Edit"
                      onClick={() => onEditJob && onEditJob(job)}
                    >
                      <Edit className="w-4 h-4 text-gray-600 group-hover:text-purple-600" />
                    </button>
                    <button
                      className="p-1.5 hover:bg-red-100 rounded transition-colors group"
                      title="Delete"
                      onClick={() => {
                        if (onDeleteJob && confirm(`Are you sure you want to delete "${job.jobTitle}"?\n\nThis action cannot be undone and will remove all associated data.`)) {
                          onDeleteJob(job.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-gray-600 group-hover:text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Rows per page:</span>
          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="px-2 py-1 border border-gray-200 rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          <span className="ml-4 font-medium">
            {startIndex + 1}–{Math.min(endIndex, jobs.length)} of {jobs.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-[#2465E8] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-[#2465E8] disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}