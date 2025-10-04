import { useState } from 'react';

/**
 * Question Form Component
 * Form for adding new questions with basic metadata
 */
const QuestionForm = () => {
  const [formData, setFormData] = useState({
    bookName: '',
    authorName: '',
    subject: '',
    exerciseNumber: '',
    sectionNumber: '',
    subsectionNumber: '',
    subSubsectionNumber: '',
    pageNumber: '',
    exampleNumber: '',
    answer: '',
    explanation: '',
  });

  const [errors, setErrors] = useState({});

  // Subject options
  const subjects = [
    { value: '', label: 'Select a subject' },
    { value: 'mathematics', label: 'Mathematics' },
    { value: 'science', label: 'Science' },
    { value: 'english', label: 'English' },
    { value: 'social-studies', label: 'Social Studies' },
  ];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.bookName.trim()) {
      newErrors.bookName = 'Book name is required';
    }

    if (!formData.authorName.trim()) {
      newErrors.authorName = 'Author name is required';
    }

    if (!formData.subject) {
      newErrors.subject = 'Please select a subject';
    }

    // Page number is the only required numeric field
    if (!formData.pageNumber.trim()) {
      newErrors.pageNumber = 'Page number is required';
    }

    // All other numeric fields are optional - no validation needed

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log('Form submitted with data:', formData);

      // Reset form after successful submission
      setFormData({
        bookName: '',
        authorName: '',
        subject: '',
        exerciseNumber: '',
        sectionNumber: '',
        subsectionNumber: '',
        subSubsectionNumber: '',
        pageNumber: '',
        exampleNumber: '',
        answer: '',
        explanation: '',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Question</h2>

      {/* Book Name Field */}
      <div className="mb-4">
        <label htmlFor="bookName" className="block text-sm font-medium text-gray-700 mb-2">
          Book Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="bookName"
          name="bookName"
          value={formData.bookName}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
            errors.bookName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter book name"
        />
        {errors.bookName && (
          <p className="mt-1 text-sm text-red-500">{errors.bookName}</p>
        )}
      </div>

      {/* Author Name Field */}
      <div className="mb-4">
        <label htmlFor="authorName" className="block text-sm font-medium text-gray-700 mb-2">
          Author Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="authorName"
          name="authorName"
          value={formData.authorName}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
            errors.authorName ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter author name"
        />
        {errors.authorName && (
          <p className="mt-1 text-sm text-red-500">{errors.authorName}</p>
        )}
      </div>

      {/* Subject Field */}
      <div className="mb-6">
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
          Subject <span className="text-red-500">*</span>
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
            errors.subject ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          {subjects.map(subject => (
            <option key={subject.value} value={subject.value}>
              {subject.label}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p className="mt-1 text-sm text-red-500">{errors.subject}</p>
        )}
      </div>

      {/* Numeric Fields Section */}
      <div className="border-t pt-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Location Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Page Number Field */}
          <div>
            <label htmlFor="pageNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Page Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="pageNumber"
              name="pageNumber"
              value={formData.pageNumber}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                errors.pageNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="e.g., 45"
            />
            {errors.pageNumber && (
              <p className="mt-1 text-sm text-red-500">{errors.pageNumber}</p>
            )}
          </div>

          {/* Exercise Number Field */}
          <div>
            <label htmlFor="exerciseNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Exercise Number
            </label>
            <input
              type="text"
              id="exerciseNumber"
              name="exerciseNumber"
              value={formData.exerciseNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 1.1, 11.1"
            />
          </div>

          {/* Section Number Field */}
          <div>
            <label htmlFor="sectionNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Section Number
            </label>
            <input
              type="text"
              id="sectionNumber"
              name="sectionNumber"
              value={formData.sectionNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 1, 2, a, b"
            />
          </div>

          {/* Subsection Number Field */}
          <div>
            <label htmlFor="subsectionNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Subsection Number
            </label>
            <input
              type="text"
              id="subsectionNumber"
              name="subsectionNumber"
              value={formData.subsectionNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 1, a, b"
            />
          </div>

          {/* Sub-subsection Number Field */}
          <div>
            <label htmlFor="subSubsectionNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Sub-subsection Number
            </label>
            <input
              type="text"
              id="subSubsectionNumber"
              name="subSubsectionNumber"
              value={formData.subSubsectionNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 1, i, ii"
            />
          </div>

          {/* Example Number Field */}
          <div>
            <label htmlFor="exampleNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Example Number <span className="text-gray-400 text-xs">(Optional)</span>
            </label>
            <input
              type="text"
              id="exampleNumber"
              name="exampleNumber"
              value={formData.exampleNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholder="e.g., 1, 2"
            />
          </div>
        </div>
      </div>

      {/* Answer and Explanation Section */}
      <div className="border-t pt-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Answer & Solution</h3>

        {/* Answer Field */}
        <div className="mb-4">
          <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-2">
            Answer <span className="text-gray-400 text-xs">(Optional)</span>
          </label>
          <input
            type="text"
            id="answer"
            name="answer"
            value={formData.answer}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Enter the answer to this question"
          />
        </div>

        {/* Explanation Field */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="explanation" className="block text-sm font-medium text-gray-700">
              Explanation <span className="text-gray-400 text-xs">(Optional)</span>
            </label>
            <button
              type="button"
              onClick={() => console.log('Third-party integration for explanation capture')}
              className="text-sm bg-secondary-500 text-white px-4 py-1 rounded hover:bg-secondary-600 transition-colors"
            >
              Capture Explanation
            </button>
          </div>
          <textarea
            id="explanation"
            name="explanation"
            value={formData.explanation}
            onChange={handleChange}
            rows="6"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Explain how to solve this problem step by step..."
          />
          <p className="mt-1 text-xs text-gray-500">
            Use the "Capture Explanation" button to integrate with drawing/writing tools for detailed solutions.
          </p>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors font-medium"
        >
          Add Question
        </button>
      </div>
    </form>
  );
};

export default QuestionForm;
