# ResumeLens – AI-Powered Resume Analyzer

ResumeLens is a full-stack AI-powered application that evaluates resumes against job descriptions. It combines traditional text similarity scoring with Large Language Model (LLM)-based analysis to help candidates understand how well their resumes align with a target role.

## Features

- **PDF Resume Upload:** Upload resumes in PDF format.
- **Resume–Job Description Matching:** Calculates a similarity score using text-based analysis.
- **AI-Powered Evaluation:** Uses Groq LLM to analyze resume content against job requirements.
- **Skill Gap Analysis:** Categorizes skills into:
  - Matching Skills
  - Partially Matching Skills
  - Missing Skills
- **Experience Analysis:** Identifies relevant experience from the resume.
- **Improvement Suggestions:** Provides actionable recommendations to strengthen the resume.
- **Interactive Frontend:** Displays analysis results through a React-based interface.

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | React, JavaScript, CSS |
| Backend | Python, FastAPI |
| AI Integration | Groq API, LLM |
| PDF Processing | pypdf |
| Similarity Analysis | Text-based similarity scoring |
| API Communication | REST API |
| Development Tools | VS Code, Git, GitHub |

## Architecture

ResumeLens follows a frontend–backend architecture.

1. The user uploads a PDF resume and enters a job description through the React frontend.
2. The frontend sends the data to the FastAPI backend using an HTTP POST request.
3. The backend extracts text from the PDF using pypdf.
4. A similarity analysis module calculates the resume–job description match score.
5. The extracted resume text and job description are sent to the Groq API for AI-powered evaluation.
6. The backend combines the results and returns them to the frontend.
7. React displays the match score, skill classification, experience analysis and recommendations.

## Project Structure

```text
Resume-Reviewer/
│
├── backend/
│   ├── main.py
│   ├── resume_parser.py
│   ├── similarity.py
│   ├── reviewer.py
│   ├── pipeline.py
│   ├── groq_client.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/Muktha151203/Resume-Reviewer.git
cd Resume-Reviewer
```

### 2. Set up the backend

Create and activate a virtual environment:

**Windows PowerShell:**

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Create a `.env` file inside the `backend` directory and add:

```env
GROQ_API_KEY=your_groq_api_key
```

### 3. Start the backend

```powershell
cd backend
python -m uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 4. Set up the frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Future Improvements

- OCR support for scanned PDF resumes.
- More advanced resume scoring and evaluation.
- Resume improvement and tailoring suggestions.
- Cloud deployment for public access.

## Author

**Muktha S R**

- GitHub: [Muktha151203](https://github.com/Muktha151203)
- LinkedIn: [Muktha S R](https://www.linkedin.com/in/mukthasr151203/)

---

*ResumeLens – Making resume evaluation smarter with AI.*
