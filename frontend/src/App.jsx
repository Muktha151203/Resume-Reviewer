
import { useState } from "react";
import "./App.css";

function App() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!resume || !jobDescription.trim()) {
      setError("Please upload a PDF and enter a job description.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("job_description", jobDescription);

      const response = await fetch(
        "http://127.0.0.1:8000/analyze",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Resume analysis failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to the backend. Is FastAPI running?"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <nav className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">R</span>
          ResumeLens
        </a>
        <span className="nav-label">AI Resume Reviewer</span>
      </nav>

      <section className="hero">
        <span className="eyebrow">YOUR NEXT CAREER MOVE</span>

        <h1>
          Make your resume
          <br />
          <span>stand out.</span>
        </h1>

        <p className="subtitle">
          Compare your resume with a job description and discover
          your strengths, skill gaps, and opportunities to improve.
        </p>

        <form className="review-form" onSubmit={handleSubmit}>
          <label className="section-label">01 — YOUR RESUME</label>

          <label className="upload-box" htmlFor="resume">
            <span className="upload-icon">↑</span>
            <strong>
              {resume ? resume.name : "Upload your resume"}
            </strong>
            <span className="muted">
              {resume
                ? "PDF selected"
                : "Choose a PDF file from your computer"}
            </span>
            <span className="browse-button">Choose PDF</span>
          </label>

          <input
            id="resume"
            type="file"
            accept=".pdf,application/pdf"
            onChange={(event) =>
              setResume(event.target.files?.[0] ?? null)
            }
            hidden
          />

          <label className="section-label job-label">
            02 — JOB DESCRIPTION
          </label>

          <textarea
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste the job description you're targeting..."
            rows={7}
            required
          />

          <button
            className="analyze-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Analyzing your resume..." : "Analyze my resume"}
            {!loading && <span>→</span>}
          </button>

          {error && <p className="error-message">{error}</p>}

          <p className="form-note">
            PDF resume · AI-powered feedback · Actionable recommendations
          </p>
        </form>

        {result && (
          <section className="results">
            <h2>Your Resume Analysis</h2>

            <div className="score-card">
              <span>Resume match score</span>
              <strong>{result.match_score}%</strong>
            </div>

            <h3>Overall assessment</h3>
            <p>{result.ai_review.overall_assessment}</p>

            {[
              ["Matching Skills", result.ai_review.matching_skills],
              ["Partial Skills", result.ai_review.partial_skills],
              ["Missing Skills", result.ai_review.missing_skills],
              ["Relevant Experience", result.ai_review.relevant_experience],
              ["Areas for Improvement", result.ai_review.areas_for_improvement],
              ["Recommendations", result.ai_review.recommendations],
            ].map(([title, items]) => (
              <div className="result-section" key={title}>
                <h3>{title}</h3>
                {items.length > 0 ? (
                  <ul>
                    {items.map((item, index) => (
                      <li key={`${title}-${index}`}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">None identified.</p>
                )}
              </div>
            ))}
          </section>
        )}
      </section>

      <footer>
        Built to help you turn your skills into your next opportunity.
      </footer>
    </main>
  );
}

export default App;

