import { useState } from 'react';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { JobApplicationForm } from './components/candidate/JobApplicationForm';
import { ApplicationSubmitted } from './components/candidate/ApplicationSubmitted';
import { InterviewInstructions } from './components/candidate/InterviewInstructions';
import { SimplifiedLiveInterview } from './components/candidate/SimplifiedLiveInterview';
import { InterviewSubmission } from './components/candidate/InterviewSubmission';

type AppView =
  | 'admin-dashboard'
  | 'job-application'
  | 'application-submitted'
  | 'interview-instructions'
  | 'live-interview'
  | 'interview-submission';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('admin-dashboard');
  const [candidateEmail, setCandidateEmail] = useState('candidate@example.com');

  const renderView = () => {
    switch (currentView) {
      case 'admin-dashboard':
        return <AdminDashboard />;
      
      case 'job-application':
        return (
          <JobApplicationForm
            onSubmit={(email) => {
              setCandidateEmail(email);
              setCurrentView('application-submitted');
            }}
          />
        );
      
      case 'application-submitted':
        return <ApplicationSubmitted email={candidateEmail} />;
      
      case 'interview-instructions':
        return (
          <InterviewInstructions onStart={() => setCurrentView('live-interview')} />
        );
      
      case 'live-interview':
        return (
          <SimplifiedLiveInterview onComplete={() => setCurrentView('interview-submission')} />
        );
      
      case 'interview-submission':
        return (
          <InterviewSubmission
            onReturnDashboard={() => setCurrentView('application-submitted')}
          />
        );
      
      default:
        return (
          <JobApplicationForm
            onSubmit={(email) => {
              setCandidateEmail(email);
              setCurrentView('application-submitted');
            }}
          />
        );
    }
  };

  return (
    <div className="relative">
      {renderView()}
      
      {/* Quick Navigation (for demo purposes) */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 p-3">
          <p className="text-xs text-gray-500 mb-2 font-medium">Quick Nav (Demo)</p>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => setCurrentView('admin-dashboard')}
              className="px-3 py-1.5 text-xs bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Admin Dashboard
            </button>
            <div className="border-t border-gray-200 my-1"></div>
            <button
              onClick={() => setCurrentView('job-application')}
              className="px-3 py-1.5 text-xs bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Job Application
            </button>
            <button
              onClick={() => setCurrentView('interview-instructions')}
              className="px-3 py-1.5 text-xs bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg hover:shadow-lg transition-all"
            >
              Interview (via email link)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}