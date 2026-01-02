import { useState } from 'react';
import { Eye, Mail, Phone, Download } from 'lucide-react';
import type { Candidate, CandidateStatus } from '../../types/admin';

interface CandidatesTableProps {
  candidates: Candidate[];
  onCandidateClick: (candidate: Candidate) => void;
}

export function CandidatesTable({ candidates, onCandidateClick }: CandidatesTableProps) {
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const totalPages = Math.ceil(candidates.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentCandidates = candidates.slice(startIndex, endIndex);

  const handleSelectAll = () => {
    if (selectedCandidates.length === currentCandidates.length) {
      setSelectedCandidates([]);
    } else {
      setSelectedCandidates(currentCandidates.map((candidate) => candidate.id));
    }
  };

  const handleSelectCandidate = (candidateId: string) => {
    if (selectedCandidates.includes(candidateId)) {
      setSelectedCandidates(selectedCandidates.filter((id) => id !== candidateId));
    } else {
      setSelectedCandidates([...selectedCandidates, candidateId]);
    }
  };

  const getStatusColor = (status: CandidateStatus) => {
    switch (status) {
      case 'Applied':
        return 'bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 border-gray-300';
      case 'Screening':
        return 'bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 border-blue-300';
      case 'Interview':
        return 'bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 border-orange-300';
      case 'Shortlisted':
        return 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border-purple-300';
      case 'Rejected':
        return 'bg-gradient-to-r from-red-100 to-rose-100 text-red-700 border-red-300';
      case 'Hired':
        return 'bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 border-emerald-300';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-emerald-600 font-bold';
    if (score >= 75) return 'text-blue-600 font-semibold';
    if (score >= 60) return 'text-orange-600 font-medium';
    return 'text-gray-600';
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
                  checked={selectedCandidates.length === currentCandidates.length && currentCandidates.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded border-gray-300 text-[#2465E8] focus:ring-[#2465E8]/30"
                />
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Candidate ID
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Name
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Job Title
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Applied
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Match
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Status
              </th>
              <th className="px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Score
              </th>
              <th className="w-28 px-3 py-3 text-left text-xs text-gray-600 uppercase tracking-wider font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentCandidates.map((candidate) => (
              <tr
                key={candidate.id}
                onClick={() => onCandidateClick(candidate)}
                className="hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 cursor-pointer transition-all"
              >
                <td
                  className="px-3 py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="checkbox"
                    checked={selectedCandidates.includes(candidate.id)}
                    onChange={() => handleSelectCandidate(candidate.id)}
                    className="w-4 h-4 rounded border-gray-300 text-[#2465E8] focus:ring-[#2465E8]/30"
                  />
                </td>
                <td className="px-3 py-3 text-sm text-gray-600 whitespace-nowrap font-medium">
                  {candidate.candidateId}
                </td>
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-full flex items-center justify-center">
                      <span className="text-xs text-white font-semibold">
                        {candidate.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 font-medium">{candidate.name}</p>
                      <p className="text-xs text-gray-500">{candidate.location}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-sm text-gray-900">{candidate.jobTitle}</td>
                <td className="px-3 py-3 text-sm text-gray-600 whitespace-nowrap">
                  {new Date(candidate.appliedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-3 py-3">
                  <span className={`text-sm ${getMatchScoreColor(candidate.matchScore)}`}>
                    {candidate.matchScore}%
                  </span>
                </td>
                <td className="px-3 py-3">
                  <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs border whitespace-nowrap font-medium shadow-sm ${getStatusColor(candidate.status)}`}>
                    {candidate.status}
                  </span>
                </td>
                <td className="px-3 py-3 text-sm text-gray-900 text-center font-semibold">
                  {candidate.interviewScore ? `${candidate.interviewScore}%` : '-'}
                </td>
                <td
                  className="px-3 py-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-0.5">
                    <button
                      onClick={() => onCandidateClick(candidate)}
                      className="p-1.5 hover:bg-blue-100 rounded transition-colors group"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4 text-gray-600 group-hover:text-[#2465E8]" />
                    </button>
                    <button
                      onClick={() => {
                        window.location.href = `mailto:${candidate.email}`;
                      }}
                      className="p-1.5 hover:bg-purple-100 rounded transition-colors group"
                      title="Send Email"
                    >
                      <Mail className="w-4 h-4 text-gray-600 group-hover:text-purple-600" />
                    </button>
                    <button
                      onClick={() => {
                        // Create a mock resume download
                        const link = document.createElement('a');
                        link.href = '#';
                        link.download = candidate.resume || `${candidate.name.replace(/\s+/g, '_')}_Resume.pdf`;
                        // In real app, this would fetch the actual resume file
                        alert(`Downloading resume: ${candidate.resume || `${candidate.name}_Resume.pdf`}\n\nIn production, this would download the actual uploaded resume file.`);
                      }}
                      className="p-1.5 hover:bg-emerald-100 rounded transition-colors group"
                      title="Download Resume"
                    >
                      <Download className="w-4 h-4 text-gray-600 group-hover:text-emerald-600" />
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
            {startIndex + 1}–{Math.min(endIndex, candidates.length)} of {candidates.length}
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