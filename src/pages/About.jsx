import { Users, BookOpen, Target, Heart } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About InterviewHub</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          A platform dedicated to helping students prepare for on-campus company placements through shared experiences and insights.
        </p>
      </div>

      {/* Mission Section */}
      <div className="card mb-8">
        <div className="flex items-start space-x-4">
          <Target className="h-8 w-8 text-primary-600 mt-1" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              InterviewHub was created with a simple yet powerful mission: to democratize access to interview preparation 
              resources for students pursuing on-campus placements. We believe that knowledge sharing is the key to 
              leveling the playing field and helping every student achieve their career goals.
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="h-6 w-6 text-primary-600" />
            <h3 className="text-xl font-semibold text-gray-900">Community-Driven</h3>
          </div>
          <p className="text-gray-700">
            Our platform thrives on the contributions of students who share their real interview experiences. 
            Every post helps build a comprehensive knowledge base for future candidates.
          </p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="h-6 w-6 text-primary-600" />
            <h3 className="text-xl font-semibold text-gray-900">Comprehensive Insights</h3>
          </div>
          <p className="text-gray-700">
            From technical questions to behavioral tips, system design challenges to HR rounds, 
            find detailed breakdowns of every aspect of the interview process.
          </p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Target className="h-6 w-6 text-primary-600" />
            <h3 className="text-xl font-semibold text-gray-900">On-Campus Focus</h3>
          </div>
          <p className="text-gray-700">
            Specifically designed for on-campus placement experiences, with insights relevant to 
            university recruitment processes and company-specific interview patterns.
          </p>
        </div>

        <div className="card">
          <div className="flex items-center space-x-3 mb-4">
            <Heart className="h-6 w-6 text-primary-600" />
            <h3 className="text-xl font-semibold text-gray-900">Student-Friendly</h3>
          </div>
          <p className="text-gray-700">
            Built by students, for students. Our platform is designed to be intuitive, 
            accessible, and focused on what matters most during placement season.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How It Works</h2>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Share Your Experience</h3>
              <p className="text-gray-700">
                After your interview or online assessment, share your experience with the community. 
                Include details about questions asked, tips that helped, and overall advice for future candidates.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Discover & Learn</h3>
              <p className="text-gray-700">
                Browse experiences by company, role, or difficulty level. Use our search and filter 
                features to find the most relevant insights for your preparation.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Prepare & Succeed</h3>
              <p className="text-gray-700">
                Use the insights and tips shared by your peers to prepare effectively for your interviews. 
                Learn from others' experiences to avoid common pitfalls and maximize your chances of success.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Share */}
      <div className="card mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Share Your Experience?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Help Your Peers</h3>
            <p className="text-gray-700">
              Your experience could be the key insight that helps another student succeed in their interview. 
              Every shared experience makes the community stronger.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Build Your Network</h3>
            <p className="text-gray-700">
              Connect with other students going through similar experiences. Share knowledge and build 
              relationships that could benefit your career.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Give Back</h3>
            <p className="text-gray-700">
              If you benefited from others' shared experiences, pay it forward by sharing your own. 
              It's a way to contribute to the success of future generations of students.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Stay Updated</h3>
            <p className="text-gray-700">
              By sharing your experience, you help keep the platform current with the latest interview 
              trends and company-specific processes.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="card bg-primary-50 border-primary-200">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-primary-900 mb-4">Ready to Share Your Experience?</h2>
          <p className="text-primary-800 mb-6">
            Help other students by sharing your interview or OA experience. Your insights could make all the difference.
          </p>
          <a href="/add-experience" className="btn-primary">
            Share Your Experience
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
