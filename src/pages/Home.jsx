/**
 * Home Page Component
 * Landing page for the learning management application
 */
const Home = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Welcome to Student Learning Management
        </h1>
        <p className="text-xl text-gray-600">
          A personalized learning platform for better exam preparation.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-semibold text-primary-700 mb-3">For Teachers</h2>
          <ul className="text-gray-600 space-y-2">
            <li>• Add questions from textbooks with detailed metadata</li>
            <li>• Categorize by subject and focus areas</li>
            <li>• Create custom exams with flexible criteria</li>
            <li>• Track student performance</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-semibold text-secondary-600 mb-3">For Students</h2>
          <ul className="text-gray-600 space-y-2">
            <li>• Take timed exams at your convenience</li>
            <li>• Get instant feedback on answers</li>
            <li>• View detailed performance analytics</li>
            <li>• Receive personalized recommendations</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
