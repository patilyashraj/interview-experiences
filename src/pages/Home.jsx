import { useState, useMemo } from 'react';
import ExperienceCard from '../components/ExperienceCard';
import SearchAndFilter from '../components/SearchAndFilter';
import { ArrowUpDown, Clock, Heart } from 'lucide-react';

const Home = ({ experiences, onLike }) => {
  const [filters, setFilters] = useState({
    search: '',
    company: '',
    role: '',
    year: '',
    difficulty: ''
  });
  
  const [sortBy, setSortBy] = useState('recent');

  const filteredAndSortedExperiences = useMemo(() => {
    let filtered = experiences.filter(experience => {
      const matchesSearch = !filters.search || 
        experience.company.toLowerCase().includes(filters.search.toLowerCase()) ||
        experience.role.toLowerCase().includes(filters.search.toLowerCase()) ||
        experience.overallTips.toLowerCase().includes(filters.search.toLowerCase()) ||
        experience.tags.some(tag => tag.toLowerCase().includes(filters.search.toLowerCase()));
      
      const matchesCompany = !filters.company || experience.company === filters.company;
      const matchesRole = !filters.role || experience.role === filters.role;
      const matchesYear = !filters.year || experience.year === parseInt(filters.year);
      const matchesDifficulty = !filters.difficulty || experience.difficulty === filters.difficulty;

      return matchesSearch && matchesCompany && matchesRole && matchesYear && matchesDifficulty;
    });

    // Sort experiences
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'likes':
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
        break;
      default:
        break;
    }

    return filtered;
  }, [experiences, filters, sortBy]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleSearchChange = (value) => {
    setFilters(prev => ({
      ...prev,
      search: value
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          InterviewHub
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Share and explore on-campus interview & OA experiences. Learn from your peers and prepare for your next placement.
        </p>
      </div>

      {/* Search and Filters */}
      <SearchAndFilter 
        filters={filters}
        onFilterChange={handleFilterChange}
        onSearchChange={handleSearchChange}
      />

      {/* Sort Options */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-2">
          <ArrowUpDown className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field w-auto text-sm"
          >
            <option value="recent">Most Recent</option>
            <option value="likes">Most Liked</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
        
        <div className="text-sm text-gray-600">
          {filteredAndSortedExperiences.length} experience{filteredAndSortedExperiences.length !== 1 ? 's' : ''} found
        </div>
      </div>

      {/* Experiences Grid */}
      {filteredAndSortedExperiences.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedExperiences.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              onLike={onLike}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No experiences found</h3>
          <p className="text-gray-600">
            Try adjusting your search criteria or filters to find what you're looking for.
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
