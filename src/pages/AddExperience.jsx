import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import { companies, roles, years, difficulties, tags } from '../data/mockData';

const AddExperience = ({ onAdd }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    role: '',
    year: new Date().getFullYear(),
    type: 'Interview',
    difficulty: 'Medium',
    rounds: [
      {
        name: '',
        description: '',
        questions: [''],
        tips: ''
      }
    ],
    overallTips: '',
    tags: []
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleRoundChange = (index, field, value) => {
    const updatedRounds = [...formData.rounds];
    updatedRounds[index] = {
      ...updatedRounds[index],
      [field]: value
    };
    setFormData(prev => ({
      ...prev,
      rounds: updatedRounds
    }));
  };

  const handleQuestionChange = (roundIndex, questionIndex, value) => {
    const updatedRounds = [...formData.rounds];
    updatedRounds[roundIndex].questions[questionIndex] = value;
    setFormData(prev => ({
      ...prev,
      rounds: updatedRounds
    }));
  };

  const addQuestion = (roundIndex) => {
    const updatedRounds = [...formData.rounds];
    updatedRounds[roundIndex].questions.push('');
    setFormData(prev => ({
      ...prev,
      rounds: updatedRounds
    }));
  };

  const removeQuestion = (roundIndex, questionIndex) => {
    const updatedRounds = [...formData.rounds];
    updatedRounds[roundIndex].questions.splice(questionIndex, 1);
    setFormData(prev => ({
      ...prev,
      rounds: updatedRounds
    }));
  };

  const addRound = () => {
    setFormData(prev => ({
      ...prev,
      rounds: [
        ...prev.rounds,
        {
          name: '',
          description: '',
          questions: [''],
          tips: ''
        }
      ]
    }));
  };

  const removeRound = (index) => {
    if (formData.rounds.length > 1) {
      const updatedRounds = formData.rounds.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        rounds: updatedRounds
      }));
    }
  };

  const handleTagToggle = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.company.trim()) newErrors.company = 'Company is required';
    if (!formData.role.trim()) newErrors.role = 'Role is required';
    if (!formData.overallTips.trim()) newErrors.overallTips = 'Overall tips are required';

    // Validate rounds
    formData.rounds.forEach((round, index) => {
      if (!round.name.trim()) {
        newErrors[`round${index}Name`] = 'Round name is required';
      }
      if (!round.description.trim()) {
        newErrors[`round${index}Description`] = 'Round description is required';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Clean up empty questions
      const cleanedRounds = formData.rounds.map(round => ({
        ...round,
        questions: round.questions.filter(q => q.trim() !== '')
      }));

      const experienceData = {
        ...formData,
        rounds: cleanedRounds,
        name: formData.name.trim() || 'Anonymous'
      };

      onAdd(experienceData);
      navigate('/');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Share Your Experience</h1>
          <p className="text-gray-600 mt-2">Help other students by sharing your interview or OA experience</p>
        </div>
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Information */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Basic Information</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Anonymous"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company *
              </label>
              <select
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                className={`input-field ${errors.company ? 'border-red-500' : ''}`}
              >
                <option value="">Select Company</option>
                {companies.map((company) => (
                  <option key={company} value={company}>
                    {company}
                  </option>
                ))}
              </select>
              {errors.company && <p className="text-red-500 text-sm mt-1">{errors.company}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role *
              </label>
              <select
                value={formData.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
                className={`input-field ${errors.role ? 'border-red-500' : ''}`}
              >
                <option value="">Select Role</option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              {errors.role && <p className="text-red-500 text-sm mt-1">{errors.role}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year
              </label>
              <select
                value={formData.year}
                onChange={(e) => handleInputChange('year', parseInt(e.target.value))}
                className="input-field"
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value)}
                className="input-field"
              >
                <option value="Interview">Interview</option>
                <option value="OA">Online Assessment</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => handleInputChange('difficulty', e.target.value)}
                className="input-field"
              >
                {difficulties.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Interview Rounds */}
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Interview Rounds</h2>
            <button
              type="button"
              onClick={addRound}
              className="flex items-center space-x-2 btn-secondary"
            >
              <Plus className="h-4 w-4" />
              <span>Add Round</span>
            </button>
          </div>

          {formData.rounds.map((round, roundIndex) => (
            <div key={roundIndex} className="border border-gray-200 rounded-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Round {roundIndex + 1}</h3>
                {formData.rounds.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeRound(roundIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Round Name *
                  </label>
                  <input
                    type="text"
                    value={round.name}
                    onChange={(e) => handleRoundChange(roundIndex, 'name', e.target.value)}
                    placeholder="e.g., Technical Round 1, HR Round"
                    className={`input-field ${errors[`round${roundIndex}Name`] ? 'border-red-500' : ''}`}
                  />
                  {errors[`round${roundIndex}Name`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`round${roundIndex}Name`]}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <input
                    type="text"
                    value={round.description}
                    onChange={(e) => handleRoundChange(roundIndex, 'description', e.target.value)}
                    placeholder="Brief description of the round"
                    className={`input-field ${errors[`round${roundIndex}Description`] ? 'border-red-500' : ''}`}
                  />
                  {errors[`round${roundIndex}Description`] && (
                    <p className="text-red-500 text-sm mt-1">{errors[`round${roundIndex}Description`]}</p>
                  )}
                </div>
              </div>

              {/* Questions */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Questions Asked
                </label>
                {round.questions.map((question, questionIndex) => (
                  <div key={questionIndex} className="flex space-x-2 mb-2">
                    <input
                      type="text"
                      value={question}
                      onChange={(e) => handleQuestionChange(roundIndex, questionIndex, e.target.value)}
                      placeholder="Enter a question"
                      className="input-field flex-1"
                    />
                    {round.questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQuestion(roundIndex, questionIndex)}
                        className="text-red-500 hover:text-red-700 px-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addQuestion(roundIndex)}
                  className="text-primary-600 hover:text-primary-700 text-sm"
                >
                  + Add Question
                </button>
              </div>

              {/* Tips */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tips for this round
                </label>
                <textarea
                  value={round.tips}
                  onChange={(e) => handleRoundChange(roundIndex, 'tips', e.target.value)}
                  placeholder="Share tips and advice for this round..."
                  rows="3"
                  className="input-field"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Overall Tips */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Overall Tips & Advice</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Overall Tips *
            </label>
            <textarea
              value={formData.overallTips}
              onChange={(e) => handleInputChange('overallTips', e.target.value)}
              placeholder="Share your overall experience, tips, and advice for future candidates..."
              rows="4"
              className={`input-field ${errors.overallTips ? 'border-red-500' : ''}`}
            />
            {errors.overallTips && <p className="text-red-500 text-sm mt-1">{errors.overallTips}</p>}
          </div>
        </div>

        {/* Tags */}
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Tags</h2>
          <p className="text-gray-600 mb-4">Select relevant tags to help others find your experience</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagToggle(tag)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  formData.tags.includes(tag)
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>Share Experience</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddExperience;
