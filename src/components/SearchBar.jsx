import React from 'react';

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <input
      type="text"
      className="w-full px-4 py-2 border border-slate-300 text-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      placeholder="Search by name..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
    />
  );
}

export default SearchBar;