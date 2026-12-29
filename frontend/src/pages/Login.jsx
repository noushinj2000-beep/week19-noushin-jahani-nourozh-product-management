import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        try {
            const result = await loginUser({
                username,
                password,
            });

            sessionStorage.setItem(
                "user",
                JSON.stringify(result.user)
            );

            navigate("/dashboard");

        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <main className="page">
            <h1 className="page-title">بوت کمپ بوتواستارت</h1>

            <form className="login-card" onSubmit={handleSubmit}>

                <div className="logo">
                    <img src="/logo.png" alt="Logo" />
                </div>

                <h2 className="form-title">فرم ورود</h2>

                <input
                    type="text"
                    placeholder="نام کاربری"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="رمز عبور"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" className="login-btn">
                    ورود
                </button>

                {error && <p className="login-error">{error}</p>}

                <Link to="/register" className="signup-link">
                    ایجاد حساب کاربری!
                </Link>

            </form>
        </main>
    );
}

export default Login;