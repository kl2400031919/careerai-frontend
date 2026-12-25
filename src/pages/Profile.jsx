
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Profile() {
    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");
    const userName = localStorage.getItem("userName") || "Student";

    const [profile, setProfile] = useState({
        phone: "",
        location: "",
        degree: "",
        branch: "",
        college: "",
        graduationYear: "",
        skills: "",
        preferredJobRole: ""
    });

    const [message, setMessage] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!userId) {
            navigate("/login");
            return;
        }

        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await API.get(`/api/profile/${userId}`);
            setProfile(response.data);
            setIsEditing(true);
        } catch (error) {
            if (error.response?.status === 404) {
                setMessage("Please create your student profile.");
            } else {
                setMessage("Unable to load profile.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            if (isEditing) {
                await API.put(`/api/profile/${userId}`, profile);
                setMessage("Profile updated successfully!");
            } else {
                await API.post(`/api/profile/${userId}`, profile);
                setMessage("Profile created successfully!");
                setIsEditing(true);
            }
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Failed to save profile."
            );
        }
    };

    if (loading) {
        return <div className="profile-loading">Loading profile...</div>;
    }

    return (
        <div className="profile-page">

            {/* Top Navigation */}
            <header className="profile-topbar">
                <Link to="/dashboard" className="profile-brand">
                    ✦ CareerAI
                </Link>

                <Link to="/dashboard" className="back-dashboard">
                    ← Back to Dashboard
                </Link>
            </header>

            {/* Profile Heading */}
            <main className="profile-content">

                <div className="profile-heading">
                    <div>
                        <p className="profile-subtitle">ACCOUNT SETTINGS</p>
                        <h1>My Student Profile</h1>
                        <p>Manage your personal and academic information.</p>
                    </div>
                </div>

                {/* Student Information Card */}
                <div className="student-summary">
                    <div className="student-avatar">
                        {userName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2>{userName}</h2>
                        <p>{localStorage.getItem("userEmail")}</p>
                        <span>STUDENT ACCOUNT</span>
                    </div>
                </div>

                {/* Profile Form */}
                <section className="profile-form-card">

                    <div className="form-heading">
                        <h2>Personal & Academic Details</h2>
                        <p>Keep your information updated for better job recommendations.</p>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="profile-form-grid">

                            <div className="profile-field">
                                <label>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={profile.phone || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Location</label>
                                <input
                                    name="location"
                                    placeholder="Enter your city"
                                    value={profile.location || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Degree</label>
                                <input
                                    name="degree"
                                    placeholder="Example: B.Tech"
                                    value={profile.degree || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Branch</label>
                                <input
                                    name="branch"
                                    placeholder="Example: CSE"
                                    value={profile.branch || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field full-width">
                                <label>College / University</label>
                                <input
                                    name="college"
                                    placeholder="Enter college name"
                                    value={profile.college || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Graduation Year</label>
                                <input
                                    type="number"
                                    name="graduationYear"
                                    placeholder="Example: 2028"
                                    value={profile.graduationYear || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field">
                                <label>Preferred Job Role</label>
                                <input
                                    name="preferredJobRole"
                                    placeholder="Example: Data Engineer"
                                    value={profile.preferredJobRole || ""}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="profile-field full-width">
                                <label>Technical Skills</label>
                                <textarea
                                    name="skills"
                                    placeholder="Example: Java, Python, SQL, React"
                                    value={profile.skills || ""}
                                    onChange={handleChange}
                                    required
                                />
                                <small>Separate your skills using commas.</small>
                            </div>

                        </div>

                        <div className="profile-form-actions">
                            <button type="submit">
                                {isEditing ? "Save Changes" : "Create Profile"} →
                            </button>
                        </div>

                    </form>

                    {message && (
                        <div className={
                            message.includes("successfully")
                                ? "profile-message success"
                                : "profile-message"
                        }>
                            {message}
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default Profile;
