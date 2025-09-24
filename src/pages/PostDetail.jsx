import { useParams, Link } from 'react-router-dom';
import { Heart, Calendar, Building, User, Clock, ArrowLeft, Tag } from 'lucide-react';

const PostDetail = ({ experiences, onLike }) => {
  const { id } = useParams();
  const experience = experiences.find(exp => exp.id === parseInt(id));

  if (!experience) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Experience not found</h2>
        <p className="text-gray-600 mb-6">The experience you're looking for doesn't exist.</p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    );
  }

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
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link 
        to="/" 
        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Experiences</span>
      </Link>

      {/* Header */}
      <div className="card mb-8">
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-3">
              <Building className="h-5 w-5 text-gray-500" />
              <h1 className="text-3xl font-bold text-gray-900">{experience.company}</h1>
            </div>
            
            <div className="flex items-center space-x-2 mb-3">
              <User className="h-4 w-4 text-gray-500" />
              <span className="text-xl text-gray-700">{experience.role}</span>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{experience.year}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{formatDate(experience.date)}</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-3">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(experience.difficulty)}`}>
              {experience.difficulty}
            </span>
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">
              {experience.type}
            </span>
            <button
              onClick={() => onLike(experience.id)}
              className="flex items-center space-x-1 text-gray-500 hover:text-red-500 transition-colors"
            >
              <Heart className="h-5 w-5" />
              <span className="text-sm font-medium">{experience.likes}</span>
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {experience.tags.map((tag, index) => (
            <span 
              key={index}
              className="inline-flex items-center space-x-1 px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full font-medium"
            >
              <Tag className="h-3 w-3" />
              <span>{tag}</span>
            </span>
          ))}
        </div>

        {/* Overall Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Overall Tips & Advice</h3>
          <p className="text-blue-800">{experience.overallTips}</p>
        </div>
      </div>

      {/* Interview Rounds */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Interview Rounds</h2>
        
        {experience.rounds.map((round, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">{round.name}</h3>
              <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                Round {index + 1}
              </span>
            </div>
            
            <div className="mb-4">
              <p className="text-gray-700">{round.description}</p>
            </div>

            {/* Questions */}
            {round.questions && round.questions.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Questions Asked:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {round.questions.map((question, qIndex) => (
                    <li key={qIndex} className="text-gray-700">{question}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tips */}
            {round.tips && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <h4 className="font-semibold text-yellow-900 mb-1">Tips for this round:</h4>
                <p className="text-yellow-800 text-sm">{round.tips}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Author Info */}
      <div className="card mt-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Shared by</p>
            <p className="font-medium text-gray-900">{experience.name}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Posted on</p>
            <p className="font-medium text-gray-900">{formatDate(experience.date)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
