import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    cognome: "",
    email: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // qui invece dell'alert vai alla success page
    navigate("/Success");
  };

  return (
    <div className="register-page">

      <form className="register-form" onSubmit={handleSubmit}>

        <h1>Registrazione</h1>
        <p>Entra nel sistema MSN Nexus Desk</p>

        <input
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
        />

        <input
          name="cognome"
          placeholder="Cognome"
          value={form.cognome}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <button type="submit">
          Registrati
        </button>

      </form>

    </div>
  );
}