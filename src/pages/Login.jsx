
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/auth/login", {
                email,
                password
            });

            const user = response.data;

            if (user.message === "Login successful!") {

                // Store logged-in student details
                localStorage.setItem("userId", user.userId);
                localStorage.setItem("userName", user.name);
                localStorage.setItem("userEmail", user.email);
                localStorage.setItem("userRole", user.role);

                navigate("/dashboard");

            } else {
                setMessage(user.message || "Login failed!");
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Login failed! Please try again."
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>CareerAI</h1>
                <p>Welcome back! Login to your account.</p>

                <form onSubmit={handleLogin}>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>
                </form>

                {message && <p>{message}</p>}

                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
