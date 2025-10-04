# Student Learning Management Application - Project Context

## Project Overview
A local React-based learning management application built for personalized exam preparation. The app helps parents/teachers manage questions from textbooks and allows students to take timed exams with performance tracking.

**Project Name:** eduapp-cc
**Tech Stack:** React 19, Vite 7, Tailwind CSS 3, React Router 7

## Current Status

### ✅ Completed Tasks

#### Phase 1: Initial Setup
- **Task 1.1:** React project initialized with Vite
  - Folder structure: `components/`, `pages/`, `services/`, `utils/`, `hooks/`, `context/`
  - React Router configured with 5 pages: Home, Questions, Exams, Take Exam, Results
  - Navigation bar with active link highlighting

- **Task 1.2:** Styling Framework Setup
  - Tailwind CSS 3 installed and configured
  - Custom theme with primary (blue) and secondary (pink) color palettes
  - Layout component with header, main content area, and footer
  - Responsive design with clean, professional styling

#### Phase 2: Question Management
- **Task 2.1:** Basic Question Form - Part 1
  - Created `QuestionForm` component (`src/components/QuestionForm.jsx`)
  - Fields: Book Name, Author Name, Subject (dropdown with 4 subjects)
  - Form validation with required field checking
  - Console.log output on submission

- **Task 2.2:** Basic Question Form - Part 2
  - Added numeric/alphanumeric location fields (all optional except Page Number):
    - Page Number (required) - any format
    - Exercise Number - supports formats like `1.1`, `11.1`
    - Section Number - supports `1`, `a`, `b`, etc.
    - Subsection Number - supports `1`, `a`, `b`, etc.
    - Sub-subsection Number - supports `1`, `i`, `ii`, etc.
    - Example Number (optional)
  - All fields accept alphanumeric input (no strict numeric validation)
  - Fields organized in responsive 2-column grid under "Location Details" section

- **Additional Enhancement:**
  - Added Answer field (optional text input)
  - Added Explanation field (optional textarea, 6 rows)
  - Added "Capture Explanation" button for future third-party integration
  - Both fields in "Answer & Solution" section

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Main layout with header, content, footer
│   ├── Navbar.jsx          # Navigation with active link highlighting
│   └── QuestionForm.jsx    # Question management form (all fields)
├── pages/
│   ├── Home.jsx            # Landing page with feature cards
│   ├── Questions.jsx       # Question management page (uses QuestionForm)
│   ├── Exams.jsx           # Exam creation (placeholder)
│   ├── TakeExam.jsx        # Student exam interface (placeholder)
│   └── Results.jsx         # Results & analytics (placeholder)
├── App.jsx                 # Router setup with Layout
├── index.css               # Tailwind imports
└── main.jsx                # App entry point
```

## Form Fields Summary

### QuestionForm Component
**Basic Information:**
- Book Name (required)
- Author Name (required)
- Subject (required dropdown)

**Location Details:**
- Page Number (required)
- Exercise Number (optional, alphanumeric)
- Section Number (optional, alphanumeric)
- Subsection Number (optional, alphanumeric)
- Sub-subsection Number (optional, alphanumeric)
- Example Number (optional, alphanumeric)

**Answer & Solution:**
- Answer (optional)
- Explanation (optional textarea)
- "Capture Explanation" button (logs to console)

## Key Design Decisions

1. **Validation:** Only required fields are Book Name, Author Name, Subject, and Page Number. All other fields are optional and accept any text/alphanumeric format.

2. **No Database Yet:** All form submissions currently log to console. Data persistence will be added in future phases.

3. **Flexible Input:** Numeric fields accept alphanumeric values to support various textbook formatting (e.g., exercise "1.1", section "a", subsection "ii").

4. **Third-party Integration:** "Capture Explanation" button is a placeholder for future integration with drawing/writing tools for visual explanations.

## Next Steps / Pending Tasks

- Add actual question text field to the form
- Implement local storage or database for question persistence
- Build exam creation interface
- Create exam-taking interface with timer
- Develop results and analytics dashboard
- Add question editing/deletion functionality

## Running the Project

```bash
npm install
npm run dev
```

The app runs on http://localhost:5173

## Notes for Claude

- Always create a todo list before starting any new task
- Mark todos as completed immediately after finishing each step
- Avoid using emojis unless explicitly requested
- Keep responses concise and to the point
- All numeric/location fields support flexible alphanumeric input
- Only Page Number has required validation among location fields
