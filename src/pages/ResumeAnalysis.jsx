
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function ResumeAnalysis() {
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");

    const [resumes, setResumes] = useState([]);
    const [resumeId, setResumeId] = useState("");
    const [targetRole, setTargetRole] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [analyzing, setAnalyzing] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        fetchResumes();
    }, []);

    const fetchResumes = async () => {
        try {
            const response = await API.get(`/api/resumes/${userId}`);
            setResumes(response.data);
        } catch (error) {
            setMessage("Unable to load your resumes.");
        } finally {
            setLoading(false);
        }
    };

    const handleAnalysis = async (e) => {
        e.preventDefault();

        if (!resumeId) {
            setMessage("Please select a resume.");
            return;
        }

        setAnalyzing(true);
        setMessage("");
        setAnalysis(null);

        try {
            const response = await API.post(
                `/api/ai/analyze-resume/${resumeId}`,
                null,
                {
                    params: targetRole.trim()
                        ? { targetRole: targetRole.trim() }
                        : {}
                }
            );

            let result = response.data;

            // Handle JSON returned as a string
            if (typeof result === "string") {
                result = JSON.parse(result);
            }

            setAnalysis(result);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Resume analysis failed. Please try again."
            );
        } finally {
            setAnalyzing(false);
        }
    };

    if (loading) {
        return <div className="analysis-loading">Loading resumes...</div>;
    }

    return (
        <div className="analysis-page">

            <header className="profile-topbar">
                <Link to="/dashboard" className="profile-brand">
                    ✦ CareerAI
                </Link>

                <Link to="/dashboard" className="back-dashboard">
                    ← Back to Dashboard
                </Link>
            </header>

            <main className="analysis-content">

                <div className="analysis-heading">
                    <p>AI POWERED CAREER INSIGHTS</p>
                    <h1>AI Resume Analysis</h1>
                    <span>
                        Discover your resume strengths and improve your career opportunities.
                    </span>
                </div>

                <section className="analysis-form-card">

                    <div className="analysis-icon">🤖</div>

                    <h2>Analyze Your Resume</h2>

                    <p>
                        Let Gemini AI review your resume and provide personalized feedback.
                    </p>

                    {resumes.length === 0 ? (

                        <div className="analysis-empty">
                            <p>You haven't uploaded a resume yet.</p>
                            <Link to="/resumes">Upload Resume →</Link>
                        </div>

                    ) : (

                        <form onSubmit={handleAnalysis}>

                            <label>Select Resume</label>

                            <select
                                value={resumeId}
                                onChange={(e) => setResumeId(e.target.value)}
                                required
                            >
                                <option value="">Choose an uploaded resume</option>

                                {resumes.map((resume) => (
                                    <option key={resume.id} value={resume.id}>
                                        {resume.fileName}
                                    </option>
                                ))}
                            </select>

                            <label>Target Job Role</label>

                            <input
                                type="text"
                                value={targetRole}
                                onChange={(e) => setTargetRole(e.target.value)}
                                placeholder="Example: Data Engineer"
                            />

                            <button
                                type="submit"
                                disabled={analyzing}
                            >
                                {analyzing
                                    ? "Analyzing Resume..."
                                    : "✨ Analyze My Resume"}
                            </button>

                        </form>
                    )}

                    {message && (
                        <div className="analysis-message">
                            {message}
                        </div>
                    )}

                </section>

                {analysis && (

                    <section className="analysis-results">

                        <div className="analysis-result-heading">
                            <p>YOUR AI REPORT</p>
                            <h2>Resume Analysis Results</h2>
                        </div>

                        <div className="analysis-result-card">
                            <h3>🎯 Suggested Job Roles</h3>
                            <ul>
                                {(analysis.suggestedRoles || []).map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="analysis-result-card">
                            <h3>💪 Resume Strengths</h3>
                            <ul>
                                {(analysis.resumeStrengths || []).map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="analysis-result-card">
                            <h3>📚 Missing Skills</h3>
                            <ul>
                                {(analysis.missingSkills || []).map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="analysis-result-card">
                            <h3>💡 Improvements</h3>
                            <ul>
                                {(analysis.improvements || []).map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="analysis-result-card">
                            <h3>🚀 Learning Roadmap</h3>
                            <ul>
                                {(analysis.learningRoadmap || []).map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="analysis-feedback">
                            <h3>⭐ Overall Feedback</h3>
                            <p>{analysis.overallFeedback}</p>
                        </div>

                    </section>

                )}

            </main>
        </div>
    );
}

export default ResumeAnalysis;
