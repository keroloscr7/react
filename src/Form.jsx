import { useState } from "react";

export default function Form({ title, fields, onSubmit, submitLabel, extraTop, children }) {
  const [values, setValues] = useState({});
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (name, value) => {
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setErrorMessage("");
    try {
      await onSubmit(values);
    } catch (error) {
      const serverError = error.response?.data;
      setErrorMessage(serverError?.message || serverError?.errors?.msg || "Something went wrong");
    }
    setIsLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white rounded-xl shadow p-6 mt-10 space-y-3">
      <h1 className="text-2xl font-extrabold text-brand">{title}</h1>

      {fields.map(([name, label, type = "text"]) => (
        <div key={name}>
          <label className="text-sm">{label}</label>
          <input
            required
            type={type}
            value={values[name] || ""}
            onChange={(event) => handleChange(name, event.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>
      ))}

      {extraTop}
      {errorMessage && <p className="text-red-600 text-sm">{errorMessage}</p>}

      <button disabled={isLoading} className="w-full bg-brand text-white rounded py-2 disabled:opacity-50">
        {isLoading ? "Please wait..." : submitLabel}
      </button>

      {children}
    </form>
  );
}