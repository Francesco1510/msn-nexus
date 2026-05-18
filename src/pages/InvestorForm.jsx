import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function InvestorForm() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    email: "",
    interest: "",
    message: ""
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // simulazione submit
    setTimeout(() => {
      navigate("/success");
    }, 500);
  }

  return (
    <div className="investor-form-page">

      <div className="investor-form-box">

        <div className="form-badge">
          INVESTOR BRIEFING ACCESS
        </div>

        <h1>
          Request private access
        </h1>

        <p>
          Enter your details to access strategic information
          about MSN Nexus Desk.
        </p>

        <form onSubmit={handleSubmit} className="investor-form">

          <input
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
          />

          <input
            name="company"
            placeholder="Company / Fund"
            onChange={handleChange}
          />

          <input
            name="role"
            placeholder="Role (Investor, Founder, etc.)"
            onChange={handleChange}
          />

          <input
            name="email"
            placeholder="Business Email"
            type="email"
            onChange={handleChange}
            required
          />

          <select
            name="interest"
            onChange={handleChange}
          >
            <option value="">Investment Interest</option>
            <option>Seed</option>
            <option>Pre-Seed</option>
            <option>Strategic Partner</option>
            <option>Advisor</option>
          </select>

          <textarea
            name="message"
            placeholder="Message (optional)"
            onChange={handleChange}
          />

          <button type="submit">
            Request Access
          </button>

        </form>

      </div>

    </div>
  );
}