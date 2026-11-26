import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";
import Form from "../Form.jsx";
import { useApp } from "../store.jsx";

const registerFields = [
  ["name", "Name"],
  ["email", "Email", "email"],
  ["phone", "Phone", "tel"],
  ["password", "Password", "password"],
  ["rePassword", "Confirm password", "password"],
];

const loginFields = [
  ["email", "Email", "email"],
  ["password", "Password", "password"],
];

const changePasswordFields = [
  ["currentPassword", "Current password", "password"],
  ["password", "New password", "password"],
  ["rePassword", "Confirm new password", "password"],
];

export function Register() {
  const navigate = useNavigate();

  const register = async (values) => {
    await api.post("/auth/signup", values);
    navigate("/login");
  };

  return <Form title="Create account" submitLabel="Register" fields={registerFields} onSubmit={register} />;
}

export function Login() {
  const navigate = useNavigate();
  const { login, toast } = useApp();

  const signIn = async (values) => {
    const response = await api.post("/auth/signin", values);
    login(response.data.token);
    toast("Logged in");
    navigate("/");
  };

  return (
    <Form title="Welcome back" submitLabel="Login" fields={loginFields} onSubmit={signIn}>
      <p className="text-sm text-center">
        <Link to="/forgot-password" className="text-brand">Forgot password?</Link>
        {" · "}
        <Link to="/register" className="text-brand">Create account</Link>
      </p>
    </Form>
  );
}

export function Forgot() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");

  const sendCode = async (values) => {
    await api.post("/auth/forgotPasswords", values);
    setEmail(values.email);
    setStep(2);
  };

  const verifyCode = async (values) => {
    await api.post("/auth/verifyResetCode", values);
    setStep(3);
  };

  const resetPassword = async (values) => {
    await api.put("/auth/resetPassword", { email, newPassword: values.newPassword });
    navigate("/login");
  };

  if (step === 1) {
    return <Form title="Forgot password" submitLabel="Send code" fields={[["email", "Email", "email"]]} onSubmit={sendCode} />;
  }
  if (step === 2) {
    return <Form title="Enter the code from your email" submitLabel="Verify" fields={[["resetCode", "Reset code"]]} onSubmit={verifyCode} />;
  }
  return <Form title="New password" submitLabel="Reset password" fields={[["newPassword", "New password", "password"]]} onSubmit={resetPassword} />;
}

export function ChangePassword() {
  const { login, toast } = useApp();

  const changePassword = async (values) => {
    const response = await api.put("/users/changeMyPassword", values);
    login(response.data.token);
    toast("Password updated");
  };

  return <Form title="Change password" submitLabel="Update password" fields={changePasswordFields} onSubmit={changePassword} />;
}