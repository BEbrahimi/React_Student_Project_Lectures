import { Bell, ChevronDown, Menu, Search } from "lucide-react";

function Header({ activePage, onMenuClick }) {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
          onClick={onMenuClick}
        >
          <Menu size={23} />
        </button>
        <div>
          <h2 className="text-lg md:text-xl font-bold text-slate-800">
            {activePage}
          </h2>
          <p className="hidden sm:block text-xs text-slate-400 mt-1">
            Welcome to TechLearn Management System
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden md:flex items-center bg-slate-100 rounded-xl px-4 py-2.5 w-64">
          <Search size={18} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent outline-none px-3 text-sm w-full text-slate-700"
          />
        </div>

        <button className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-600">
          <Bell size={21} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="Admin"
            className="w-10 h-10 rounded-full object-cover"
          />

          <div className="hidden md:block">
            <h3 className="text-sm font-semibold text-slate-800">Admin User</h3>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
          <ChevronDown size={17} className="hidden md:block text-slate-400" />
        </div>
      </div>
    </header>
  );
}

export default Header;