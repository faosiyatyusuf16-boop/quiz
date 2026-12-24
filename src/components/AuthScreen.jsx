import { useState } from "react";

function AuthScreen({ onLoginSuccess, totalQuestions }) {
  const [isLoginMode, setIsLoginMode] = useState(false); 
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    difficulty: "",
    note: "",
    agreed: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // Get existing registered users from localStorage
    const savedUsers = JSON.parse(localStorage.getItem("quizUsers")) || [];

    if (isLoginMode) {
      // LOGIN LOGIC
      if (!formData.email.trim() || !formData.password.trim()) {
        setError("Please enter both your email and password.");
        return;
      }

      const foundUser = savedUsers.find(
        (u) =>
          u.email.toLowerCase() === formData.email.toLowerCase() &&
          u.password === formData.password,
      );

      if (!foundUser) {
        setError("Invalid email or password. Please try again or register.");
        return;
      }

      onLoginSuccess(foundUser);
    } else {
      // REGISTRATION LOGIC
      if (
        !formData.firstName.trim() ||
        !formData.lastName.trim() ||
        !formData.email.trim() ||
        !formData.password.trim() ||
        !formData.difficulty ||
        !formData.agreed
      ) {
        setError(
          "Please fill in all required fields (*) to create your account.",
        );
        return;
      }

      const alreadyExists = savedUsers.some(
        (u) => u.email.toLowerCase() === formData.email.toLowerCase(),
      );

      if (alreadyExists) {
        setError("An account with this email already exists. Please log in.");
        return;
      }

      // Save new user to localStorage
      const updatedUsers = [...savedUsers, formData];
      localStorage.setItem("quizUsers", JSON.stringify(updatedUsers));

      onLoginSuccess(formData);
    }
  };

  const switchMode = () => {
    setIsLoginMode(!isLoginMode);
    setError("");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>{isLoginMode ? "Welcome Back" : "Create Quiz Account"}</h1>
      <p className="subtitle">
        {isLoginMode
          ? "Log in with your email and password to start playing."
          : `Register once to play the ${totalQuestions}-question General Knowledge Quiz.`}
      </p>

      {error && <p className="error-msg">{error}</p>}

      {/* Show First & Last Name ONLY when registering */}
      {!isLoginMode && (
        <div className="form-row">
          <div className="form-group">
            <label>
              First Name <span className="star">*</span>
            </label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>
              Last Name <span className="star">*</span>
            </label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
            />
          </div>
        </div>
      )}

      <div className="form-group">
        <label>
          Email Address <span className="star">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>
          Password <span className="star">*</span>
        </label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </div>

      {/* Show Mode, Note & Consent ONLY when registering */}
      {!isLoginMode && (
        <>
          <div className="form-group">
            <label>
              Player Type <span className="star">*</span>
            </label>
            <div className="form-row">
              <label
                className={`radio-box ${
                  formData.difficulty === "Casual Player"
                    ? "selected-radio"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  value="Casual Player"
                  checked={formData.difficulty === "Casual Player"}
                  onChange={handleChange}
                />
                Casual Player
              </label>

              <label
                className={`radio-box ${
                  formData.difficulty === "Trivia Pro" ? "selected-radio" : ""
                }`}
              >
                <input
                  type="radio"
                  name="difficulty"
                  value="Trivia Pro"
                  checked={formData.difficulty === "Trivia Pro"}
                  onChange={handleChange}
                />
                Trivia Pro
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Personal Goal / Fun Note</label>
            <textarea
              name="note"
              rows="2"
              value={formData.note}
              onChange={handleChange}
            ></textarea>
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="agreed"
              checked={formData.agreed}
              onChange={handleChange}
            />
            <span>
              I agree to play fairly without searching answers{" "}
              <span className="star">*</span>
            </span>
          </label>
        </>
      )}

      <button type="submit" className="primary-btn">
        {isLoginMode ? "Log In & Start Quiz" : "Register & Start Quiz"}
      </button>

      <p className="toggle-text">
        {isLoginMode
          ? "Don't have an account? "
          : "Already created an account? "}
        <button type="button" className="link-btn" onClick={switchMode}>
          {isLoginMode ? "Register here" : "Log in here"}
        </button>
      </p>
    </form>
  );
}

export default AuthScreen;
