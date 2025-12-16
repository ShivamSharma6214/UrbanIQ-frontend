import { useState, useCallback } from "react";
import { registerUser, loginUser, fetchUser } from "../api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

interface AuthResponse {
  token?: string;
  message?: string;
  error?: string;
}

const InputField = ({
  type,
  placeholder,
  value,
  onChange,
}: {
  type: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
}) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="w-full px-4 py-2 rounded-md
               bg-[#020617]
               text-[var(--text-primary)]
               placeholder:text-[#6B7280]
               border border-[var(--border-default)]
               focus:border-[var(--accent-primary)] focus:outline-none
               transition-colors duration-300"
  />
);

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();

  const handleSubmit = useCallback(async () => {
    setMessage(""); // clear previous messages
    try {
      let res: AuthResponse;
      if (isSignUp) {
        res = await registerUser({ name, email, password });
      } else {
        res = await loginUser({ email, password });
      }
      if (res.token) {
        // Fetch and store user; set global token
        try { const u = await fetchUser(res.token); setUser(u); } catch {}
        setToken(res.token);
        setLoggedIn(true);
        navigate("/", { replace: true });
      } else {
        setMessage(res.error || (isSignUp ? "Registration failed" : "Login failed"));
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
      console.error(err);
    }
  }, [isSignUp, name, email, password]);

  return (
    <>
      <div className="min-h-screen flex items-center justify-center
                      bg-[var(--bg-main)] px-4 sm:px-6">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl
                        bg-[var(--bg-surface)] border border-[var(--border-default)]
                        transition-colors duration-500">

          <h2 className="text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] text-center mb-6 tracking-tight">
            {isSignUp ? "Sign Up" : "Sign In"}
          </h2>

          <div className="space-y-4">
            {isSignUp && (
              <InputField type="text" placeholder="Name" value={name} onChange={setName} />
            )}
            <InputField type="email" placeholder="Email" value={email} onChange={setEmail} />
            <InputField type="password" placeholder="Password" value={password} onChange={setPassword} />

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-2 rounded-md
                         bg-[var(--accent-primary)]
                         text-white
                         font-medium hover:opacity-90 transition
                         focus:outline-none focus:ring-0 border-0"
            >
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </div>

          {message && (
            <p className="text-center mt-2 text-red-500">{message}</p>
          )}

          {loggedIn && (
            <p className="text-center mt-2 text-green-400 font-medium">
              🎉 Congratulations! You are logged in.
            </p>
          )}

          <p className="text-center mt-4 text-[var(--text-secondary)]">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-medium text-[var(--accent-primary)] hover:opacity-80 transition-colors focus:outline-none focus:ring-0"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}
