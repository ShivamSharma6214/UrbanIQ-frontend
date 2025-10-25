import { useState, useCallback } from "react";
import { registerUser, loginUser, fetchUser } from "../api";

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
               bg-[#F5E0C8] dark:bg-[#5C432A]
               text-[#1C1C1C] dark:text-[#D2B48C]
               border border-black/20
               focus:ring-2 focus:ring-[#8B5E3C] outline-none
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

  const handleSubmit = useCallback(async () => {
    setMessage(""); // clear previous messages
    try {
      let res: AuthResponse;
      if (isSignUp) {
        res = await registerUser({ name, email, password });
        setMessage(res.message || res.error || "Sign up successful!");
      } else {
        res = await loginUser({ email, password });
        if (res.token) {
          localStorage.setItem("token", res.token);
          await fetchUser(res.token);
          setLoggedIn(true);
        } else {
          setMessage(res.error || "Login failed");
        }
      }
    } catch (err) {
      setMessage("Something went wrong. Please try again.");
      console.error(err);
    }
  }, [isSignUp, name, email, password]);

  return (
    <>
      {/* Top gradient line */}
      <div className="fixed top-[72px] left-0 right-0 h-2 z-40
                      bg-gradient-to-r from-[#C78C5E] to-[#A67C52]
                      dark:from-[#4A3521] dark:to-[#3A2618]" />

      <div className="min-h-screen flex items-center justify-center
                      bg-[#D2B48C] dark:bg-[#3E2C1C] px-4 sm:px-6">
        <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl shadow-2xl
                        bg-gradient-to-tr from-[#E6C89C] to-[#C78C5E]
                        dark:from-[#4A3524] dark:to-[#3A2618]
                        transition-colors duration-500">

          <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1C1C] dark:text-[#D2B48C] text-center mb-6">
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
                         bg-[#8B5E3C] dark:bg-[#A67C52]
                         text-[#F5E0C8] dark:text-[#1C1C1C]
                         font-semibold hover:opacity-90 transition
                         focus:outline-none focus:ring-0 border-0"
            >
              {isSignUp ? "Sign Up" : "Sign In"}
            </button>
          </div>

          {message && (
            <p className="text-center mt-2 text-red-500">{message}</p>
          )}

          {loggedIn && (
            <p className="text-center mt-2 text-[#1C1C1C] dark:text-[#D2B48C] font-semibold">
              🎉 Congratulations! You are logged in.
            </p>
          )}

          <p className="text-center mt-4 text-[#302f2f] dark:text-[#D2B48C]">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="font-semibold text-[#C78C5E] dark:text-[#E6C89C] hover:text-[#A67C52] dark:hover:text-[#C78C5E] transition-colors focus:outline-none focus:ring-0"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </>
  );
}
