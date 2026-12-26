import { useState } from "react";
import { Link } from "react-router-dom";
import { registerUser } from "../services/api";

function Register() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        setMessage("");
        setError("");

        if (password !== confirmPassword) {
            setError("رمز عبور و تکرار آن یکسان نیستند.");
            return;
        }

        try {
            const result = await registerUser({
                username,
                password,
            });

            setMessage(result.message);

            setUsername("");
            setPassword("");
            setConfirmPassword("");

        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>ایجاد حساب کاربری</h2>

                <div className="form-group">
                    <label>نام کاربری</label>
                    <input
                        type="text"
                        placeholder="نام کاربری را وارد کنید"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>رمز عبور</label>
                    <input
                        type="password"
                        placeholder="رمز عبور را وارد کنید"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>تکرار رمز عبور</label>
                    <input
                        type="password"
                        placeholder="رمز عبور را تکرار کنید"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </div>

                <button type="submit">ثبت‌نام</button>

                {message && <p>{message}</p>}
                {error && <p>{error}</p>}

                <p className="auth-link">
                    قبلاً ثبت‌نام کرده‌اید؟
                    <Link to="/login"> وارد شوید</Link>
                </p>
            </form>
        </div>
    );
}

export default Register;