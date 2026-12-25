
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Resumes() {
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");

    const [file, setFile] = useState(null);
    const [resumes, setResumes] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [extractingId, setExtractingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [extractedText, setExtractedText] = useState("");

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
            setMessage("Unable to load resumes.");
        } finally {
            setLoading(false);
        }
    };

    // Upload resume
    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setMessage("Please select a PDF file.");
            return;
        }

        if (file.type !== "application/pdf") {
            setMessage("Please select a valid PDF file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setMessage("File size must be below 5 MB.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setUploading(true);
        setMessage("");

        try {
            await API.post(
                `/api/resumes/upload/${userId}`,
                formData
            );

            setMessage("Resume uploaded successfully!");
            setFile(null);

            document.getElementById("resumeFile").value = "";

            await fetchResumes();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Resume upload failed."
            );
        } finally {
            setUploading(false);
        }
    };

    // Extract resume text
    const handleExtract = async (resumeId) => {
        setExtractingId(resumeId);
        setExtractedText("");
        setMessage("");

        try {
            const response = await API.get(
                `/api/resumes/${resumeId}/extract`
            );

            setExtractedText(response.data);
        } catch (error) {
            setMessage("Unable to extract resume text.");
        } finally {
            setExtractingId(null);
        }
    };

    // Delete resume
    const handleDelete = async (resumeId, fileName) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${fileName}"?`
        );

        if (!confirmed) return;

        setDeletingId(resumeId);
        setMessage("");

        try {
            await API.delete(
                `/api/resumes/${resumeId}/${userId}`
            );

            setResumes((previousResumes) =>
                previousResumes.filter(
                    (resume) => resume.id !== resumeId
                )
            );

            setExtractedText("");
            setMessage("Resume deleted successfully!");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to delete resume."
            );
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return <div className="profile-loading">Loading resumes...</div>;
    }

    return (
        <div className="resume-page">

            {/* Navigation */}
            <header className="profile-topbar">
                <Link to="/dashboard" className="profile-brand">
                    ✦ CareerAI
                </Link>

                <Link to="/dashboard" className="back-dashboard">
                    ← Back to Dashboard
                </Link>
            </header>

            <main className="resume-content">

                {/* Page Heading */}
                <div className="resume-heading">
                    <div>
                        <p>CAREER DOCUMENTS</p>
                        <h1>Resume Management</h1>
                        <span>
                            Upload, organize and review your professional resumes.
                        </span>
                    </div>

                    <div className="resume-heading-icon">📄</div>
                </div>

                {/* Upload Section */}
                <section className="resume-upload-card">

                    <div className="resume-section-heading">
                        <h2>Upload Your Resume</h2>
                        <p>Upload your latest resume in PDF format.</p>
                    </div>

                    <form onSubmit={handleUpload}>

                        <label htmlFor="resumeFile" className="resume-drop-area">
                            <div className="upload-icon">☁️</div>

                            <h3>
                                {file ? file.name : "Choose your resume"}
                            </h3>

                            <p>
                                Click below to select a PDF from your computer.
                            </p>

                            <span>PDF files only · Maximum size 5 MB</span>

                            <input
                                id="resumeFile"
                                type="file"
                                accept=".pdf,application/pdf"
                                onChange={(e) =>
                                    setFile(e.target.files[0] || null)
                                }
                                required
                            />
                        </label>

                        <button
                            type="submit"
                            className="resume-upload-button"
                            disabled={uploading}
                        >
                            {uploading ? "Uploading..." : "Upload Resume ↑"}
                        </button>

                    </form>

                    {message && (
                        <div className={
                            message.includes("successfully")
                                ? "resume-message success"
                                : "resume-message"
                        }>
                            {message}
                        </div>
                    )}

                </section>

                {/* Uploaded Resumes */}
                <section className="uploaded-resumes-section">

                    <div className="resume-section-heading">
                        <div>
                            <h2>My Uploaded Resumes</h2>
                            <p>View, extract and manage your documents.</p>
                        </div>

                        <span className="resume-count">
                            {resumes.length} Resume{resumes.length !== 1 ? "s" : ""}
                        </span>
                    </div>

                    {resumes.length === 0 ? (

                        <div className="resume-empty">
                            <div>📂</div>
                            <h3>No resumes uploaded yet</h3>
                            <p>Upload your first resume to get started.</p>
                        </div>

                    ) : (

                        <div className="resume-list">

                            {resumes.map((resume) => (

                                <div className="resume-item" key={resume.id}>

                                    <div className="resume-file-icon">
                                        📄
                                    </div>

                                    <div className="resume-details">
                                        <h3>{resume.fileName}</h3>
                                        <p>Resume ID: {resume.id}</p>
                                        <p>
                                            Uploaded:{" "}
                                            {new Date(resume.uploadDate).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="resume-actions">

                                        <button
                                            className="extract-button"
                                            onClick={() =>
                                                handleExtract(resume.id)
                                            }
                                            disabled={
                                                extractingId === resume.id ||
                                                deletingId === resume.id
                                            }
                                        >
                                            {extractingId === resume.id
                                                ? "Extracting..."
                                                : "Extract Text"}
                                        </button>

                                        <button
                                            className="delete-resume-button"
                                            onClick={() =>
                                                handleDelete(
                                                    resume.id,
                                                    resume.fileName
                                                )
                                            }
                                            disabled={
                                                deletingId === resume.id ||
                                                extractingId === resume.id
                                            }
                                        >
                                            {deletingId === resume.id
                                                ? "Deleting..."
                                                : "Delete"}
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </section>

                {/* Extracted Text */}
                {extractedText && (

                    <section className="extracted-text-card">
                        <div className="extracted-text-heading">
                            <h2>Extracted Resume Text</h2>

                            <button
                                onClick={() => setExtractedText("")}
                            >
                                Close
                            </button>
                        </div>

                        <pre>{extractedText}</pre>
                    </section>

                )}

            </main>
        </div>
    );
}

export default Resumes;
