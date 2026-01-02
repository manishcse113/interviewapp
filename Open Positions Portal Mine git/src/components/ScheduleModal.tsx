import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, User, Briefcase, Mail } from 'lucide-react';
import type { Job } from '../types';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: Job | null;
}

type ScheduleStep = 'schedule' | 'confirmed';

interface TimeSlot {
  time: string;
  available: number;
  total: number;
  status: 'Available' | 'Almost Full';
}

interface DateOption {
  day: string;
  date: number;
  month: string;
}

export function ScheduleModal({ isOpen, onClose, job }: ScheduleModalProps) {
  const [step, setStep] = useState<ScheduleStep>('schedule');
  const [selectedDate, setSelectedDate] = useState<DateOption | null>(null);
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);

  if (!job) return null;

  const handleConfirmSchedule = () => {
    setStep('confirmed');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://ai-interview.com/meeting/7dxurf');
    alert('Meeting link copied to clipboard!');
  };

  const handleClose = () => {
    setStep('schedule');
    setSelectedDate(null);
    setSelectedTime(null);
    onClose();
  };

  // Date options for scheduling
  const dateOptions: DateOption[] = [
    { day: 'Tue', date: 30, month: 'Dec' },
    { day: 'Wed', date: 31, month: 'Dec' },
    { day: 'Thu', date: 1, month: 'Jan' },
    { day: 'Fri', date: 2, month: 'Jan' },
    { day: 'Sat', date: 3, month: 'Jan' },
    { day: 'Sun', date: 4, month: 'Jan' },
    { day: 'Mon', date: 5, month: 'Jan' },
  ];

  // Time slots for scheduling
  const timeSlots: TimeSlot[] = [
    { time: '09:00 AM', available: 5, total: 20, status: 'Available' },
    { time: '10:00 AM', available: 12, total: 20, status: 'Available' },
    { time: '11:00 AM', available: 8, total: 20, status: 'Available' },
    { time: '12:00 PM', available: 15, total: 20, status: 'Almost Full' },
    { time: '01:00 PM', available: 3, total: 20, status: 'Available' },
    { time: '02:00 PM', available: 18, total: 20, status: 'Almost Full' },
    { time: '03:00 PM', available: 7, total: 20, status: 'Available' },
    { time: '04:00 PM', available: 10, total: 20, status: 'Available' },
  ];

  const currentStepNumber = step === 'schedule' ? 2 : 3;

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
            onClick={handleClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-4 sm:inset-8 md:inset-12 lg:inset-16 bg-white rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-white border-b border-gray-200/80 px-8 py-8 flex-shrink-0 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-gray-900 mb-3">
                    {step === 'schedule' ? 'Schedule Interview' : 'Interview Confirmation'}
                  </h2>
                  {step === 'schedule' && (
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <span>🏢</span>
                        <span>{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>💰</span>
                        <span>${job.salaryRange.min / 1000}k - ${job.salaryRange.max / 1000}k</span>
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleClose}
                  className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Step Progress Indicator */}
              <div className="flex items-center justify-center gap-4 mt-8">
                {[1, 2, 3].map((num, idx) => (
                  <div key={num} className="flex items-center gap-4">
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-sm ${
                        num < currentStepNumber
                          ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                          : num === currentStepNumber
                          ? 'bg-[#0066FF] text-white shadow-[#0066FF]/20'
                          : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {num < currentStepNumber ? <CheckCircle className="w-5 h-5" /> : num}
                    </div>
                    {num < 3 && (
                      <div className={`w-16 h-1 rounded-full ${num < currentStepNumber ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8">
                {/* Schedule Interview Step */}
                {step === 'schedule' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    {/* Info Banner */}
                    <div className="bg-blue-50 border border-blue-200/80 rounded-xl p-5 flex items-start gap-4 shadow-sm">
                      <div className="w-5 h-5 rounded-full border-2 border-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs text-blue-500">i</span>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Up to 20 candidates per slot · AI handles individually
                      </p>
                    </div>

                    {/* Select Date */}
                    <div className="space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-lg bg-gray-900 text-white flex items-center justify-center shadow-sm">
                          <span className="text-xs">📅</span>
                        </div>
                        <h3 className="text-gray-900">Select Date</h3>
                      </div>

                      <div className="grid grid-cols-7 gap-3">
                        {dateOptions.map((date, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedDate(date)}
                            className={`p-4 rounded-xl border-2 transition-all text-center shadow-sm ${
                              selectedDate?.date === date.date
                                ? 'border-[#0066FF] bg-[#0066FF]/5 shadow-[#0066FF]/10'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            <p className="text-sm text-gray-600">{date.day}</p>
                            <p className="text-2xl text-gray-900 my-1.5">{date.date}</p>
                            <p className="text-sm text-gray-600">{date.month}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Select Time */}
                    <div className="space-y-5">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full border-2 border-gray-900 flex items-center justify-center">
                          <span className="text-xs">🕐</span>
                        </div>
                        <h3 className="text-gray-900">Select Time</h3>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {timeSlots.map((slot, idx) => {
                          const percentage = (slot.available / slot.total) * 100;
                          const isAlmostFull = slot.status === 'Almost Full';
                          
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedTime(slot)}
                              className={`p-5 rounded-xl border transition-all text-left shadow-sm ${
                                selectedTime?.time === slot.time
                                  ? 'border-[#0066FF] bg-[#0066FF]/5 shadow-[#0066FF]/10'
                                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex items-start justify-between mb-3">
                                <p className="text-gray-900">{slot.time}</p>
                                <span
                                  className={`text-xs px-2.5 py-1 rounded-full ${
                                    isAlmostFull
                                      ? 'bg-amber-50 text-amber-700 border border-amber-200/50'
                                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200/50'
                                  }`}
                                >
                                  {slot.status}
                                </span>
                              </div>
                              <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                                <User className="w-3.5 h-3.5" />
                                <span>{slot.available}/{slot.total}</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${isAlmostFull ? 'bg-amber-500' : 'bg-emerald-500'}`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="flex justify-end pt-6">
                      <button
                        onClick={handleConfirmSchedule}
                        disabled={!selectedDate || !selectedTime}
                        className="px-8 py-3.5 bg-gradient-to-r from-[#0066FF] to-[#8B5CF6] hover:from-[#0052CC] hover:to-[#7C3AED] text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-sm hover:shadow-lg active:scale-[0.98]"
                      >
                        <span>Confirm & Schedule</span>
                        <span>→</span>
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Confirmed Step */}
                {step === 'confirmed' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto space-y-8 py-8"
                  >
                    {/* Success Icon */}
                    <div className="text-center space-y-5">
                      <div className="w-28 h-28 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto shadow-sm border border-emerald-100">
                        <CheckCircle className="w-14 h-14 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="text-gray-900 mb-3">Interview Scheduled Successfully!</h3>
                        <p className="text-gray-600 leading-relaxed">
                          Your AI interview has been confirmed. Check your email for details.
                        </p>
                      </div>
                    </div>

                    {/* Interview Details */}
                    <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 space-y-6 border border-gray-200/80 shadow-sm">
                      <h4 className="text-gray-900">Interview Details</h4>
                      
                      {/* Position */}
                      <div className="flex items-start gap-5">
                        <div className="w-14 h-14 bg-[#0066FF] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm shadow-[#0066FF]/20">
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1.5">Position</p>
                          <p className="text-gray-900">{job.title}</p>
                          <p className="text-sm text-gray-600 mt-0.5">{job.company}</p>
                        </div>
                      </div>

                      {/* Date & Time */}
                      <div className="flex items-start gap-5">
                        <div className="w-14 h-14 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm shadow-purple-500/20">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round"/>
                            <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" strokeLinecap="round"/>
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1.5">Date & Time</p>
                          <p className="text-gray-900">
                            {selectedDate ? `${selectedDate.day}, ${selectedDate.month} ${selectedDate.date}, 2025` : 'Wednesday, December 31, 2025'}
                          </p>
                          <p className="text-sm text-gray-600 mt-0.5">{selectedTime?.time || '02:00 PM'}</p>
                        </div>
                      </div>

                      {/* Meeting Link */}
                      <div className="flex items-start gap-5">
                        <div className="w-14 h-14 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm shadow-emerald-600/20">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 mb-1.5">Meeting Link</p>
                          <p className="text-[#0066FF] text-sm break-all">https://ai-interview.com/meeting/7dxurf</p>
                          <button
                            onClick={handleCopyLink}
                            className="mt-3 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center gap-2.5 shadow-sm"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            Copy Link
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Email Confirmation */}
                    <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-8 shadow-sm">
                      <div className="flex items-start gap-4 mb-5">
                        <Mail className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                        <h4 className="text-gray-900">Email Confirmation Sent</h4>
                      </div>
                      <p className="text-sm text-gray-700 mb-4 leading-relaxed">We've sent a confirmation email to with:</p>
                      <ul className="space-y-2.5 text-sm text-gray-700">
                        <li className="leading-relaxed">• Interview date and time</li>
                        <li className="leading-relaxed">• Meeting link to join the AI interview</li>
                        <li className="leading-relaxed">• Calendar invite (.ics file)</li>
                        <li className="leading-relaxed">• Preparation tips and guidelines</li>
                      </ul>
                    </div>

                    {/* Close Button */}
                    <button
                      onClick={handleClose}
                      className="w-full px-6 py-4 bg-[#0066FF] hover:bg-[#0052CC] text-white rounded-xl transition-all shadow-sm hover:shadow-lg hover:shadow-[#0066FF]/20 active:scale-[0.98]"
                    >
                      Done
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
