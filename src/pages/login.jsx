import { Mail, Lock } from "lucide-react";
import Input from "../components/input";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!emailRegex.test(email)) next.email = "Please enter a valid email.";
    if (password.length < 6) next.password = "Password must be at least 6 characters.";

    setErrors(next);
    if (Object.keys(next).length === 0) {
      login(email, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-400">
      <form onSubmit={handleSubmit} className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <div className="space-y-4">
          <Input name="email" icon={<Mail />} placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <Input name="password" icon={<Lock />} type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} />
        </div>

        <button type="submit" className="w-full mt-6 bg-blue-600 text-white py-2 rounded-xl">
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don’t have an account?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
