import { Search, Bell } from 'lucide-react';

export function Header() {
  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search jobs, candidates, or interviews..."
            className="w-full pl-9 pr-4 py-2 bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2465E8]/30 focus:border-[#2465E8] focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-gradient-to-br hover:from-orange-50 hover:to-pink-50 rounded-lg transition-all">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gradient-to-br from-orange-500 to-pink-500 rounded-full animate-pulse"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm text-gray-900 font-medium">Sarah Johnson</p>
            <p className="text-xs text-gray-500">HR Manager</p>
          </div>
          <div className="w-9 h-9 bg-gradient-to-br from-[#2465E8] to-[#8B5CF6] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-sm text-white font-semibold">SJ</span>
          </div>
        </div>
      </div>
    </div>
  );
}