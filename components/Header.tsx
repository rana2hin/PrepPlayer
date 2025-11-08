import React from 'react';

const Header = () => {
  return (
    <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 sticky top-0 z-50 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
            <path d="M11.25 4.533A9.707 9.707 0 006 3.057c-5.105 0-9.45 3.835-10.35 9.073-.056.322.196.586.513.641 1.12.195 3.106.544 4.971.929.268.055.409-.334.179-.47-1.134-.675-2.176-1.528-3.06-2.515C-.125 7.846 2.968 6 5.5 6c1.37 0 2.64.39 3.75 1.077V4.533zM12.75 4.533v2.544c1.11-.687 2.38-1.077 3.75-1.077 2.532 0 5.625 1.846 7.247 4.715-.884.987-1.926 1.84-3.06 2.515-.23.136-.089.525.179.47 1.865-.385 3.851-.734 4.971-.929.317-.055.569-.319.513-.641-.9-5.238-5.245-9.073-10.35-9.073a9.707 9.707 0 00-5.25 1.476z" />
            <path d="M9 13.5V18a.75.75 0 00.75.75h4.5a.75.75 0 00.75-.75v-4.5a.75.75 0 00-.75-.75h-4.5A.75.75 0 009 13.5z" />
            <path d="M12.75 12.557c.377.122.758.24 1.143.354a39.178 39.178 0 014.413.878.75.75 0 11-.273 1.475 37.667 37.667 0 00-4.762-.952 42.293 42.293 0 00-1.748-.208.75.75 0 11.227-1.497z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">PrepPlayer</h1>
      </div>
      <div className="text-sm text-gray-400 hidden sm:block">
        GRE Video Course
      </div>
    </header>
  );
};

export default Header;