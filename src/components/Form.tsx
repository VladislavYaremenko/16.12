import { useState } from "react";
import type { IUser } from "../types/User";
import "./Form.css";

const Form = () => {
  const [users, setUsers] = useState<IUser[]>([]);

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = (): boolean => {
    if (
      !form.email ||
      !form.firstName ||
      !form.lastName ||
      !form.phone ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("Усі поля обовʼязкові");
      return false;
    }

    if (form.password.length < 6) {
      setError("Пароль повинен містити мінімум 6 символів");
      return false;
    }

    if (form.password !== form.confirmPassword) {
      setError("Паролі не співпадають");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const newUser: IUser = {
      id: Date.now(),
      email: form.email,
      firstName: form.firstName,
      lastName: form.lastName,
      phone: form.phone,
      password: form.password,
    };

    setUsers([...users, newUser]);

    setForm({
      email: "",
      firstName: "",
      lastName: "",
      phone: "",
      password: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="form-wrapper">
      <h2>Реєстрація</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email*" value={form.email} onChange={handleChange} />
        <input name="lastName" placeholder="Прізвище*" value={form.lastName} onChange={handleChange} />
        <input name="firstName" placeholder="Імʼя*" value={form.firstName} onChange={handleChange} />
        <input name="phone" placeholder="Телефон*" value={form.phone} onChange={handleChange} />
        <input type="password" name="password" placeholder="Придумайте пароль*" value={form.password} onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="Повторіть пароль*" value={form.confirmPassword} onChange={handleChange} />

        {error && <p className="error">{error}</p>}

        <button type="submit">ЗАРЕЄСТРУВАТИСЯ</button>
      </form>

      <pre>{JSON.stringify(users, null, 2)}</pre>
    </div>
  );
};

export default Form;
