
import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Send OTP
    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await API.post("/api/auth/register", {
                name,
                email,
                password
            });

            const result = response.data.message || response.data;
            setMessage(result);

            if (result === "OTP sent successfully to your email!") {
                setOtpSent(true);
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Registration failed!"
            );
        } finally {
            setLoading(false);
        }
    };

    // Verify OTP
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await API.post("/api/auth/verify-otp", {
                email,
                otp
            });

            const result = response.data.message || response.data;
            setMessage(result);

            if (result === "Registration successful!") {
                setTimeout(() => {
                    window.location.href = "/login";
                }, 1500);
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "OTP verification failed!"
            );
        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResendOtp = async () => {
        setMessage("");
        setLoading(true);

        try {
            const response = await API.post("/api/auth/resend-otp", {
                email
            });

            const result = response.data.message || response.data;
            setMessage(result);

            if (result === "New OTP sent successfully to your email!") {
                setOtp("");
            }

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to resend OTP!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>CareerAI</h1>

                {!otpSent ? (
                    <>
                        <p>Create your account to get started.</p>

                        <form onSubmit={handleRegister}>
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />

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
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button type="submit" disabled={loading}>
                                {loading ? "Sending OTP..." : "Send OTP"}
                            </button>
                        </form>
                    </>
                ) : (
                    <>
                        <p>Verify your email address</p>

                        <p>
                            Enter the 6-digit OTP sent to {email}
                        </p>

                        <form onSubmit={handleVerifyOtp}>
                            <label>Enter OTP</label>

                            <input
                                type="text"
                                placeholder="Enter 6-digit OTP"
                                value={otp}
                                onChange={(e) =>
                                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                                }
                                maxLength="6"
                                required
                            />

                            <button
                                type="submit"
                                disabled={loading || otp.length !== 6}
                            >
                                {loading ? "Verifying..." : "Verify OTP"}
                            </button>
                        </form>

                        <div style={{
                            textAlign: "center",
                            marginTop: "15px"
                        }}>
                            <button
                                type="button"
                                onClick={handleResendOtp}
                                disabled={loading}
                            >
                                {loading ? "Please wait..." : "Resend OTP"}
                            </button>
                        </div>
                    </>
                )}

                {message && <p>{message}</p>}

                <p>
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
