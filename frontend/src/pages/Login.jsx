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

            // ذخیره اطلاعات کاربر برای استفاده در رابط کاربری
            sessionStorage.setItem(
                "user",
                JSON.stringify(result.user)
            );

            // انتقال به داشبورد
            navigate("/dashboard");

        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>ورود به حساب کاربری</h2>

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

                <button type="submit">ورود</button>

                {error && <p>{error}</p>}

                <p className="auth-link">
                    حساب کاربری ندارید؟
                    <Link to="/register"> ثبت‌نام کنید</Link>
                </p>
            </form>
        </div>
    );
}

export default Login;