import QuestionForm from '../components/QuestionForm';

/**
 * Questions Page Component
 * Page for managing questions (adding, editing, viewing)
 */
const Questions = () => {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Manage Questions</h1>
        <p className="text-gray-600">Add and manage questions from textbooks.</p>
      </div>

      <QuestionForm />
    </div>
  );
};

export default Questions;
