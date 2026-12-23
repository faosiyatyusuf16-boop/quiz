import { useState } from "react";

function RegistrationForm({ onStartQuiz, totalQuestions }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    quizTrack: "",
    goal: "",
    agreed: false,
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload

    // Simple validation for required fields (*)
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.quizTrack ||
      !formData.agreed
    ) {
      setError("Please fill in all required fields (*) to start the quiz.");
      return;
    }

    setError("");
    onStartQuiz(formData); // Sends player details to App.jsx and starts the quiz
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h1>Quiz Registration</h1>
      <p className="subtitle">
        Complete your details to begin the {totalQuestions}-question challenge.
      </p>

      {error && <p className="error-msg">{error}</p>}

      {/* Row 1: Two-column First & Last Name */}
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

      {/* Row 2: Full-width Email Address */}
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

      {/* Row 3: Two Bordered Radio Cards (Matches Query Type) */}
      <div className="form-group">
        <label>
          Select Focus Track <span className="star">*</span>
        </label>
        <div className="form-row">
          <label
            className={`radio-box ${
              formData.quizTrack === "Frontend Dev" ? "selected-radio" : ""
            }`}
          >
            <input
              type="radio"
              name="quizTrack"
              value="Frontend Dev"
              checked={formData.quizTrack === "Frontend Dev"}
              onChange={handleChange}
            />
            Frontend Dev
          </label>

          <label
            className={`radio-box ${
              formData.quizTrack === "Full Stack" ? "selected-radio" : ""
            }`}
          >
            <input
              type="radio"
              name="quizTrack"
              value="Full Stack"
              checked={formData.quizTrack === "Full Stack"}
              onChange={handleChange}
            />
            Full Stack
          </label>
        </div>
      </div>

      {/* Row 4: Textarea (Matches Message box) */}
      <div className="form-group">
        <label>Target Score / Study Note</label>
        <textarea
          name="goal"
          rows="3"
          value={formData.goal}
          onChange={handleChange}
        ></textarea>
      </div>

      {/* Row 5: Checkbox (Matches Consent checkbox) */}
      <label className="checkbox-row">
        <input
          type="checkbox"
          name="agreed"
          checked={formData.agreed}
          onChange={handleChange}
        />
        <span>
          I agree to complete the quiz without external help{" "}
          <span className="star">*</span>
        </span>
      </label>

      {/* Dark Teal Submit Button */}
      <button type="submit" className="primary-btn">
        Start Quiz
      </button>
    </form>
  );
}

export default RegistrationForm;
