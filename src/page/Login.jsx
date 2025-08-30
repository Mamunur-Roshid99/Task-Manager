import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState(""); // user name
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !name || !password) {
      alert("Fill all fields");
      return;
    }

    const user = { name, email };
    localStorage.setItem("token", "dummyToken");
    localStorage.setItem("user", JSON.stringify(user));
    navigate("/"); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
        <p className="text-gray-500 mb-6">
          Sign in to your account to continue
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          />
          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}