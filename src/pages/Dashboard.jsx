
import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const userName = localStorage.getItem("userName") || "Student";

    const handleLogout = () => {
        localStorage.removeItem("userId");
        localStorage.removeItem("userName");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userRole");

        navigate("/login");
    };

    const modules = [
        {
            icon: "👤",
            title: "My Profile",
            description:
                "Manage your personal information, academic details and career preferences.",
            link: "/profile",
            action: "View Profile"
        },
        {
            icon: "📄",
            title: "Resume Management",
            description:
                "Upload, organize and manage your professional resumes.",
            link: "/resumes",
            action: "Manage Resumes"
        },
        {
            icon: "🤖",
            title: "AI Resume Analysis",
            description:
                "Get intelligent resume feedback, strengths and improvement suggestions.",
            link: "/resume-analysis",
            action: "Analyze Resume"
        },
        {
            icon: "🎯",
            title: "Skill Gap Analysis",
            description:
                "Identify missing skills and discover what you need for your target role.",
            link: "/skill-gap",
            action: "Explore Skills"
        }
    ];

    return (
        <div className="modern-dashboard">

            {/* SIDEBAR */}
            <aside className="dashboard-sidebar">

                <Link to="/dashboard" className="sidebar-logo">
                    <span>✦</span> CareerAI
                </Link>

                <div className="sidebar-menu">

                    <p className="sidebar-label">MAIN MENU</p>

                    <nav className="sidebar-nav">

                        <Link to="/dashboard" className="active">
                            <span>▦</span>
                            Dashboard
                        </Link>

                        <Link to="/profile">
                            <span>👤</span>
                            My Profile
                        </Link>

                        <Link to="/resumes">
                            <span>📄</span>
                            Resumes
                        </Link>

                        <Link to="/resume-analysis">
                            <span>🤖</span>
                            AI Analysis
                        </Link>

                        <Link to="/skill-gap">
                            <span>🎯</span>
                            Skill Gap
                        </Link>

                    </nav>

                </div>

                <div className="sidebar-bottom">

                    <div className="sidebar-user">

                        <div className="sidebar-avatar">
                            {userName.charAt(0).toUpperCase()}
                        </div>

                        <div className="sidebar-user-details">
                            <strong>{userName}</strong>
                            <small>Student Account</small>
                        </div>

                    </div>

                    <button onClick={handleLogout}>
                        <span>↪</span> Logout
                    </button>

                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                {/* TOPBAR */}
                <header className="modern-topbar">

                    <div>
                        <p className="topbar-eyebrow">CAREERAI WORKSPACE</p>
                        <h2>Dashboard</h2>
                        <p>Welcome to your personal career workspace.</p>
                    </div>

                    <div className="user-info">

                        <div className="user-info-text">
                            <strong>{userName}</strong>
                            <small>Student Account</small>
                        </div>

                        <div className="user-avatar">
                            {userName.charAt(0).toUpperCase()}
                        </div>

                    </div>

                </header>

                {/* WELCOME BANNER */}
                <section className="welcome-banner">

                    <div className="welcome-content">

                        <p className="welcome-label">
                            YOUR CAREER JOURNEY STARTS HERE
                        </p>

                        <h1>Hello, {userName}!</h1>

                        <span>
                            Build your professional profile, improve your resume,
                            identify skill gaps and take the next step towards
                            your dream career with CareerAI.
                        </span>

                        <Link to="/profile">
                            Complete Your Profile <span>→</span>
                        </Link>

                    </div>

                    <div className="welcome-illustration">
                        <div className="welcome-icon-circle">
                            🚀
                        </div>
                    </div>

                </section>

                {/* CAREER TOOLS */}
                <section className="dashboard-section">

                    <div className="section-heading">

                        <div>
                            <p className="section-eyebrow">YOUR WORKSPACE</p>
                            <h2>Career Development Tools</h2>
                            <p>
                                Everything you need to prepare for your
                                professional journey, in one place.
                            </p>
                        </div>

                    </div>

                    <div className="modern-dashboard-grid">

                        {modules.map((module, index) => (

                            <article
                                className="modern-module-card"
                                key={module.title}
                            >

                                <div className="module-card-top">

                                    <div className="module-icon">
                                        {module.icon}
                                    </div>

                                    <span className="module-number">
                                        0{index + 1}
                                    </span>

                                </div>

                                <h3>{module.title}</h3>

                                <p>{module.description}</p>

                                <Link to={module.link}>
                                    {module.action}
                                    <span>→</span>
                                </Link>

                            </article>

                        ))}

                    </div>

                </section>

                {/* FOOTER */}
                <footer className="dashboard-footer">
                    <span>© 2026 CareerAI</span>
                    <span>
                        AI-Based Career Guidance & Resume Analysis Platform
                    </span>
                </footer>

            </main>

        </div>
    );
}

export default Dashboard;
