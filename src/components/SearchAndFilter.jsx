import { Search, Filter } from 'lucide-react';
import { companies, roles, years, difficulties } from '../data/mockData';

const SearchAndFilter = ({ filters, onFilterChange, onSearchChange }) => {
  return (
    <div className="card mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Bar */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by company, role, or keywords..."
              value={filters.search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          {/* Company Filter */}
          <select
            value={filters.company}
            onChange={(e) => onFilterChange('company', e.target.value)}
            className="input-field w-auto min-w-[120px]"
          >
            <option value="">All Companies</option>
            {companies.map((company) => (
              <option key={company} value={company}>
                {company}
              </option>
            ))}
          </select>

          {/* Role Filter */}
          <select
            value={filters.role}
            onChange={(e) => onFilterChange('role', e.target.value)}
            className="input-field w-auto min-w-[140px]"
          >
            <option value="">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          {/* Year Filter */}
          <select
            value={filters.year}
            onChange={(e) => onFilterChange('year', e.target.value)}
            className="input-field w-auto min-w-[100px]"
          >
            <option value="">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>

          {/* Difficulty Filter */}
          <select
            value={filters.difficulty}
            onChange={(e) => onFilterChange('difficulty', e.target.value)}
            className="input-field w-auto min-w-[100px]"
          >
            <option value="">All Difficulties</option>
            {difficulties.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>

          {/* Clear Filters Button */}
          {(filters.company || filters.role || filters.year || filters.difficulty || filters.search) && (
            <button
              onClick={() => {
                onFilterChange('company', '');
                onFilterChange('role', '');
                onFilterChange('year', '');
                onFilterChange('difficulty', '');
                onSearchChange('');
              }}
              className="btn-secondary text-sm"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchAndFilter;
