import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ searchQuery, onSearchChange }) => {
    return (
        <div className="z-40 w-full font-vt323 px-1">
            <div className="emerald-bg-grid emerald-border-box rounded shadow-md overflow-hidden">
                <div className="p-1 sm:p-1.5 bg-emerald-100/30">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-emerald-800" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-8 pr-3 py-1 bg-white border border-emerald-900/10 rounded-sm shadow-inner leading-tight text-gray-900 placeholder-emerald-900/40 focus:outline-none focus:ring-0 focus:border-emerald-500 sm:text-lg transition-all"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchBar;
