import { Link } from 'react-router-dom';
import { Heart, Calendar, Building, User, Clock } from 'lucide-react';

const ExperienceCard = ({ experience, onLike }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-800';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'Hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Building className="h-4 w-4 text-gray-500" />
            <span className="font-semibold text-lg text-gray-900">{experience.company}</span>
          </div>
          
          <div className="flex items-center space-x-2 mb-2">
            <User className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">{experience.role}</span>
          </div>
          
          <div className="flex items-center space-x-2 mb-3">
            <Calendar className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{experience.year}</span>
            <span className="text-gray-400">•</span>
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{formatDate(experience.date)}</span>
          </div>
        </div>
        
        <div className="flex flex-col items-end space-y-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(experience.difficulty)}`}>
            {experience.difficulty}
          </span>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {experience.type}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-gray-700 line-clamp-3">
          {experience.overallTips}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {experience.tags.slice(0, 3).map((tag, index) => (
          <span 
            key={index}
            className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full font-medium"
          >
            {tag}
          </span>
        ))}
        {experience.tags.length > 3 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
            +{experience.tags.length - 3} more
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onLike(experience.id)}
            className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors"
          >
            <Heart className="h-4 w-4" />
            <span className="text-sm">{experience.likes}</span>
          </button>
        </div>
        
        <Link
          to={`/post/${experience.id}`}
          className="btn-primary text-sm"
        >
          Read More
        </Link>
      </div>
    </div>
  );
};

export default ExperienceCard;
