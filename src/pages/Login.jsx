import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [name, setName] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    // Save name for later pages
    sessionStorage.setItem("userName", name);

    setTimeout(() => {
      navigate("/home");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center text-gray-800">
          AI Twin Login
        </h1>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-4 py-2 rounded-md"
          />

          <input
            type="email"
            placeholder="Email"
            required
            className="w-full border px-4 py-2 rounded-md"
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full border px-4 py-2 rounded-md"
          />

          <button className="w-full bg-black text-white py-2 rounded-md">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
