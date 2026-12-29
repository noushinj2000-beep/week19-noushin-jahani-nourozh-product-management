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
    <main className="page">

      <h1 className="page-title">
        بوت کمپ بوتواستارت
      </h1>

      <form className="register-card" onSubmit={handleSubmit}>

        <div className="logo">
          <img src="/logo.png" alt="لوگو" />
        </div>

        <h2 className="form-title">
          فرم ثبت نام
        </h2>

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

        <input
          type="password"
          placeholder="تکرار رمز عبور"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit" className="register-btn">
          ثبت نام
        </button>

        {message && <p className="register-message">{message}</p>}

        {error && <p className="register-error">{error}</p>}

        <Link to="/login" className="login-link">
          حساب کاربری دارید؟
        </Link>

      </form>
    </main>
  );
}

export default Register;