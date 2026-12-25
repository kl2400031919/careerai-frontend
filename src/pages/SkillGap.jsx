
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function SkillGap() {
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");

    const [resumes, setResumes] = useState([]);
    const [resumeId, setResumeId] = useState("");
    const [targetRole, setTargetRole] = useState("");
    const [result, setResult] = useState(null);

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

        if (!resumeId || !targetRole.trim()) {
            setMessage("Please select a resume and enter a target job role.");
            return;
        }

        setAnalyzing(true);
        setMessage("");
        setResult(null);

        try {
            const response = await API.post(
                `/api/ai/skill-gap/${userId}/${resumeId}`,
                null,
                {
                    params: {
                        targetRole: targetRole.trim()
                    }
                }
            );

            setResult(response.data);

        } catch (error) {
            console.error("Skill Gap Analysis Error:", error);

            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Skill gap analysis failed. Please try again."
            );
        } finally {
            setAnalyzing(false);
        }
    };

    const getSkills = (skills) => {
        if (!skills) return [];

        return skills.split(",").map(skill => skill.trim()).filter(Boolean);
    };

    const getRecommendations = (recommendations) => {
        if (!recommendations) return [];

        return recommendations
            .split(";")
            .map(item => item.trim())
            .filter(Boolean);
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
                    <p>CAREER SKILL INSIGHTS</p>
                    <h1>Skill Gap Analysis</h1>
                    <span>
                        Discover which skills you have and what you need
                        to learn for your dream job.
                    </span>
                </div>

                <section className="analysis-form-card">

                    <div className="analysis-icon">🎯</div>

                    <h2>Analyze Your Skills</h2>

                    <p>
                        Compare your current skills with the requirements
                        of your target job role.
                    </p>

                    {resumes.length === 0 ? (
                        <div className="analysis-empty">
                            <p>You haven't uploaded a resume yet.</p>
                            <Link to="/resumes">
                                Upload Resume →
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleAnalysis}>

                            <label>Select Resume</label>

                            <select
                                value={resumeId}
                                onChange={(e) => setResumeId(e.target.value)}
                                required
                            >
                                <option value="">
                                    Choose an uploaded resume
                                </option>

                                {resumes.map((resume) => (
                                    <option
                                        key={resume.id}
                                        value={resume.id}
                                    >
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
                                required
                            />

                            <button type="submit" disabled={analyzing}>
                                {analyzing
                                    ? "Analyzing Skills..."
                                    : "🎯 Analyze My Skills"}
                            </button>

                        </form>
                    )}

                    {message && (
                        <div className="analysis-message">
                            {message}
                        </div>
                    )}

                </section>

                {result && (
                    <section className="analysis-results">

                        <div className="analysis-result-heading">
                            <p>YOUR SKILL REPORT</p>
                            <h2>Skill Gap Analysis Results</h2>
                            <span>Target Role: {result.targetRole}</span>
                        </div>

                        <div className="analysis-feedback">
                            <h3>📊 Overall Skill Match</h3>
                            <h2>{result.matchPercentage}%</h2>
                            <p>
                                Your current skills match the requirements
                                of your target role.
                            </p>
                        </div>

                        <div className="analysis-result-card">
                            <h3>✅ Your Matched Skills</h3>

                            <ul>
                                {getSkills(result.matchedSkills).map(
                                    (skill, index) => (
                                        <li key={index}>{skill}</li>
                                    )
                                )}
                            </ul>
                        </div>

                        <div className="analysis-result-card">
                            <h3>📚 Missing Skills</h3>

                            <ul>
                                {getSkills(result.missingSkills).map(
                                    (skill, index) => (
                                        <li key={index}>{skill}</li>
                                    )
                                )}
                            </ul>
                        </div>

                        <div className="analysis-result-card">
                            <h3>🚀 Recommended Learning Steps</h3>

                            <ul>
                                {getRecommendations(result.recommendations).map(
                                    (item, index) => (
                                        <li key={index}>{item}</li>
                                    )
                                )}
                            </ul>
                        </div>

                    </section>
                )}

            </main>
        </div>
    );
}

export default SkillGap;
